import { sendEmail } from '../../lib/email/nodemailer.js'
import * as userRepo from '../user/user.repo.js'
import * as authRepo from './auth.repo.js'
import { getUserOrThrow, assertUserDoesNotExist } from '../user/user.helper.js'
import { comparePassword, hashPassword } from '../../pkg/utils/hash.js'
import { generateRefreshToken, generateToken, hashToken } from '../../lib/utils/token.js'
import { verifyGoogleToken } from '../../lib/utils/googleAuth.js'
import { generateOtp } from '../../pkg/utils/crypto.js'
import { logger } from '../../pkg/logger/logger.js'
import { AppError } from '../../lib/error/AppError.js'
import { cacheProvider } from '../../lib/cache/init.js'
import { toSeconds } from '../../pkg/utils/time.js'

const REFRESH_TTL_SECONDS = toSeconds.days(7)

//gathered all tokens in one function
async function issueAuthTokens(user) {

    const accessToken = generateToken({ id: user._id, name: user.name, email: user.email })
    const refreshToken = generateRefreshToken()
    const tokenHash = hashToken(refreshToken)

    logger.info('tokens', { accessToken, refreshToken, tokenHash })

    //to set userId in cache
    const userId = user._id.toString()

    //the key is the hashed token and the value is the userId
    await cacheProvider.set(`refresh:${tokenHash}`, userId, REFRESH_TTL_SECONDS)

    //using a set to include all refresh tokens for a userId --> log out/invalidate sessions from all device  
    await cacheProvider.client.sadd(`user_refresh:${userId}`, tokenHash)
    await cacheProvider.expire(`user_refresh:${userId}`, REFRESH_TTL_SECONDS)

    return { accessToken, refreshToken }
}

async function revokeAllUserRefreshTokens(userId) {
    const setKey = `user_refresh:${userId}`
    const hashes = await cacheProvider.client.smembers(setKey)

    if (hashes.length > 0) {

        for (const h of hashes) {
            await cacheProvider.del(`refresh:${h}`)
        }
    }

    await cacheProvider.del(setKey)
}

export function checkHealth() {
    const dbConnected = authRepo.checkHealth()

    if (!dbConnected) throw new AppError('DataBase connection failure', 500)

    return
}

export async function register(userData) {

    //check that user does NOT exist AND throw if it does
    await assertUserDoesNotExist({ email: userData.email })

    //hash password
    userData.password = await hashPassword(userData.password)

    //create user
    let user;
    try {
        user = await userRepo.createUser(userData)
    } catch (error) {
        //catches MongoDB duplicated-key error [race condition]
        if (error.code === 11000) {
            throw new AppError('user already exists', 409)
        }

        throw error
    }

    // => verify user email [send otp]

    //generate otp 
    const otp = generateOtp();

    //force delete every otp to this user before creating a new one
    //and
    //save otp into db
    await authRepo.createOtp({ code: otp, email: userData.email })

    //send the otp email
    sendEmail(userData.email, 'Verification Code From Truth Or Truth', `Your OTP Is <h1>${otp}</h1>`)

    return user
}

export async function verifyUser(email, code) {

    //check that user Exists AND throw if it does not
    const user = await getUserOrThrow({ email })
    //throw error if user is already verified
    if (user.isVerified === true) throw new AppError('user is already verified', 400)

    //look for otp
    const otp = await authRepo.findOtp(email)
    //throw error if otp doesnt exist
    if (!otp) throw new AppError('OTP Expired, request new OTP', 404)
    //throw error if response otp doesnt match the one in database
    if (otp.code !== code) throw new AppError('Invalid OTP', 401)
    //update user.isVerified = true
    const verifieduser = await userRepo.updateUserByEmail(email, { isVerified: true })

    //force delete every otp to this user after verification
    await authRepo.deleteOtp(email)

    return verifieduser
}

export async function login(email, password) {

    //check that user Exists AND throw if it does not
    const user = await getUserOrThrow({ email })

    if (!user.password) throw new AppError('Please log in with your OAuth provider', 403)

    //compare password hash
    const match = await comparePassword(password, user.password)
    //throw error if password is invalid
    if (!match) throw new AppError('Invalid Credentials', 403)

    //throw if user email is not verified 
    if (!user.isVerified) throw new AppError('user is not verified', 403)

    //create tokens
    return issueAuthTokens(user)

}

export async function sendOtp(email) {

    //check that user Exists AND throw if it does not
    await getUserOrThrow({ email })
    //generate otp 
    const otp = generateOtp();

    //force delete all otp to this user
    //and 
    //save new otp into db
    await authRepo.createOtp({ code: otp, email: email })

    //send the otp email
    sendEmail(email, 'Verification Code From Truth Or Truth', `Your OTP Is <h1>${otp}</h1>`)
}

export async function resetPassword(email, newPassword, otpCode) {
    // validate otp
    const otp = await authRepo.findOtp(email)
    if (!otp) throw new AppError('OTP Expired, request new OTP', 404)
    if (otp.code !== otpCode) throw new AppError('Invalid OTP', 401)

    // hash password
    const hashedNewPassword = await hashPassword(newPassword)
    // reset password
    const updatedUser = await userRepo.updateUserByEmail(email, { password: hashedNewPassword })

    //delete otp
    await authRepo.deleteOtp(email)

    //revoke active refresh tokens --> logout from all sessions
    if (updatedUser) {
        await revokeAllUserRefreshTokens(updatedUser._id.toString())
    }
}

export async function loginWithGoogle(idToken) {
    //verify idToken is from google
    const payload = await verifyGoogleToken(idToken)
    logger.info('google Token payload : ', payload);

    // if user exists return the tokens
    const user = await userRepo.findUserByEmail(payload.email)
    if (user) {
        const tokens = await issueAuthTokens(user)
        return { ...tokens, statusCode: 200 }
    }
    //if not, create user
    const newUser = await userRepo.createUser({
        email: payload.email,
        name: payload.name,
        provider: 'google',
        isVerified: true
    })

    //generate tokens
    const tokens = await issueAuthTokens(newUser)
    return { ...tokens, statusCode: 201 }

}

export async function refreshTokens(rawRefreshToken) {
    if (!rawRefreshToken) throw new AppError('missing refresh token', 401)

    const tokenHash = hashToken(rawRefreshToken)
    const userId = await cacheProvider.get(`refresh:${tokenHash}`)
    if (!userId) throw new AppError('invalid or expired refresh token', 401)

    const user = await getUserOrThrow({ id: userId })

    //rotating --> delete old refresh token before issuing new pair
    await cacheProvider.del(`refresh:${tokenHash}`)
    await cacheProvider.client.srem(`user_refresh:${userId}`, tokenHash)

    return issueAuthTokens(user)
}

export async function logout(rawRefreshToken) {
    if (!rawRefreshToken) return
    const tokenHash = hashToken(rawRefreshToken)
    const userId = await cacheProvider.get(`refresh:${tokenHash}`)
    await cacheProvider.del(`refresh:${tokenHash}`)
    if (userId) {
        // only from this session
        await cacheProvider.client.srem(`user_refresh:${userId}`, tokenHash)
    }
}