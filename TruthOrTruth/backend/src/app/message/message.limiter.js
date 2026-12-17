import { generateLimiter } from '../../lib/utils/rate-limiter.js'

export const sendMessageLimiter = generateLimiter({
    limit: 500,
})
