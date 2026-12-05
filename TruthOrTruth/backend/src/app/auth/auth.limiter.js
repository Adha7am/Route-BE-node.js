import { generateLimiter } from '../../lib/utils/rate-limiter.js'
import { toMs } from '../../pkg/utils/time.js'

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
