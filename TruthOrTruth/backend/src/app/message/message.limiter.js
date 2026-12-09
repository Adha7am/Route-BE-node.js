import { generateLimiter } from '../../lib/utils/rate-limiter.js'
import { toMs } from '../../pkg/utils/time.js'

export const sendMessageLimiter = generateLimiter({
    limit: 500,
})
