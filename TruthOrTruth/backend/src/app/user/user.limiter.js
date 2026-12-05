import { generateLimiter } from '../../lib/utils/rate-limiter.js'
import { toMs } from '../../pkg/utils/time.js'

export const getAllUsersLimiter = generateLimiter({
    limit: 60,
})

export const updatePfpLimiter = generateLimiter({
    limit: 10,
    skipFailedRequests: true,
})
