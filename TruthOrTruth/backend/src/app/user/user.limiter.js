import { generateLimiter } from '../../lib/utils/rate-limiter.js'
import { toMs } from '../../pkg/utils/time.js'

export const updatePfpLimiter = generateLimiter({
    limit: 50,
    skipFailedRequests: true,
})
