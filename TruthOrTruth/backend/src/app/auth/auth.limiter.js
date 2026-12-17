import { generateLimiter } from '../../lib/utils/rate-limiter.js'

export const registerLimiter = generateLimiter({
    ttl: 24 * 60,
    limit: 5,
    skipFailedRequests: true,
})

export const verifyUserLimiter = generateLimiter({
    limit: 5,
})

export const loginLimiter = generateLimiter({
    limit: 10,
    skipSuccessfulRequests: true,
})

export const googleLoginLimiter = generateLimiter({
    limit: 10,
    skipSuccessfulRequests: true,
})

export const otpLimiter = generateLimiter({
    ttl: 24 * 60,
    limit: 5,
})

export const resetPasswordLimiter = generateLimiter({
    ttl: 24 * 60,
    limit: 5,
})

export const refreshLimiter = generateLimiter({
    limit: 30,
})
