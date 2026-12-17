import { generateLimiter } from '../../lib/utils/rate-limiter.js'

export const createRequestLimiter = generateLimiter({
    limit: 20,
    skipFailedRequests: true,
})

export const updateRequestStatusLimiter = generateLimiter({
    limit: 30,
})

export const getRequestsLimiter = generateLimiter({
    limit: 60,
})
