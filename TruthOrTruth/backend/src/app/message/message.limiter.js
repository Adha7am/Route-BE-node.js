import { generateLimiter } from '../../lib/utils/rate-limiter.js'
import { toMs } from '../../pkg/utils/time.js'

export const sendAnonMessageLimiter = generateLimiter({
    limit: 500,
})

export const sendPublicMessageLimiter = generateLimiter({
    limit: 500,
})
