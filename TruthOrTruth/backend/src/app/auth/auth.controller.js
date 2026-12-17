import { cacheProvider } from '../../lib/cache/init.js';
import isProduction from '../../lib/utils/NODE_ENV.js';
import { logger } from '../../pkg/logger/logger.js'
import { toMs } from "../../pkg/utils/time.js";
import { validateBody } from "../../pkg/validation/validation.js";
import { googleLoginDTO, loginDTO, registerDTO, resetPasswordDTO, sendOtpDTO, verifyUserDTO } from "./auth.dto.js";
import * as authService from "./auth.service.js";


export function checkHealth(req, res, next) {

    authService.checkHealth()

    res.status(200).json({
        message: "database connected successfully",
        success: true,
    })

}

export async function register(req, res, next) {

    const data = validateBody(registerDTO, req.body)

    const user = await authService.register(data)

    res.status(201).json({
        message: 'user created successfully',
        success: true,
        data: user
    })

}

export async function verifyUser(req, res, next) {

    const data = validateBody(verifyUserDTO, req.body)
    const { email, code } = data

    const verifiedUser = await authService.verifyUser(email, code)

    res.status(200).json({
        message: 'user verified successfully',
        success: true,
        data: verifiedUser
    })
}

function setAuthCookies(res, accessToken, refreshToken) {
    res.cookie('access-token', accessToken, {
        httpOnly: true,
        maxAge: toMs.minutes(15),
        secure: isProduction,
        sameSite: 'lax',
    })
    res.cookie('refresh-token', refreshToken, {
        httpOnly: true,
        maxAge: toMs.days(7),
        secure: isProduction,
        sameSite: 'lax',
        path: '/api/auth',
    })
}

export async function login(req, res, next) {

    const data = validateBody(loginDTO, req.body)
    const { email, password } = data

    logger.info(req.rateLimit)
    const { accessToken, refreshToken } = await authService.login(email, password)

    //delete cached rate limiter
    await cacheProvider.del(req.rateLimit.key)

    setAuthCookies(res, accessToken, refreshToken)

    res.status(200).json({
        message: "logged in successfully",
        success: true
    })

}

export async function sendOtp(req, res, next) {

    const data = validateBody(sendOtpDTO, req.body)
    const { email } = data
    await authService.sendOtp(email)

    res.sendStatus(204)

}

export async function resetPassword(req, res, next) {

    const data = validateBody(resetPasswordDTO, req.body)
    const { email, newPassword, code } = data
    await authService.resetPassword(email, newPassword, code)

    res.status(200).json({
        message: "password reset successfully",
        success: true
    })

}

export async function loginWithGoogle(req, res, next) {

     const { credential } = validateBody(googleLoginDTO, req.body)
    const { accessToken, refreshToken, statusCode } = await authService.loginWithGoogle(credential)
    setAuthCookies(res, accessToken, refreshToken)

    res.status(200).json({
        message: 'user loggedin successfully ',
        success: true
    })

}

export async function refresh(req, res, next) {
    const rawRefreshToken = req.cookies?.['refresh-token'] || req.body?.refreshToken
    const { accessToken, refreshToken } = await authService.refreshTokens(rawRefreshToken)

    setAuthCookies(res, accessToken, refreshToken)

    res.status(200).json({
        message: 'tokens refreshed successfully',
        success: true,
    })
}

export async function logout(req, res, next) {
    const rawRefreshToken = req.cookies?.['refresh-token'] || req.body?.refreshToken
    await authService.logout(rawRefreshToken)

    res.clearCookie('access-token', { httpOnly: true, secure: isProduction, sameSite: 'lax' })
    res.clearCookie('refresh-token', { httpOnly: true, secure: isProduction, sameSite: 'lax', path: '/api/auth' })

    res.status(200).json({
        message: 'logged out successfully',
        success: true
    })
}