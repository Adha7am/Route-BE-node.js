import rateLimit, { ipKeyGenerator } from "express-rate-limit"
import { toMs, toSeconds } from "../../pkg/utils/time.js"
import { cacheProvider } from "../cache/init.js"
import { logger } from "../../pkg/logger/logger.js"
import { AppError } from "../error/AppError.js"


export const generateLimiter = ({
    ttl = 15,
    windowMs = toMs.minutes(ttl),
    limit = 1000,
    skipSuccessfulRequests,
    skipFailedRequests,
}) => { 
    return rateLimit({
        windowMs,
        skipSuccessfulRequests,
        skipFailedRequests,
        limit,
        keyGenerator: function (req) {
            const ip = ipKeyGenerator(req.ip, 52)
            return `${ip}::${req.method}::${req.baseUrl}${req.path}`
        },
        handler: function (req, res) {
            throw new AppError('too many requests, try again later', 429)
        },
        store: {
            async incr(key, cb) {
                try {
                    const count = await cacheProvider.incr(key);

                    if (count === 1) {
                        await cacheProvider.expire(key, toSeconds.minutes(ttl))
                    }
                    cb(null, count)
                } catch (error) {
                    cb(error)
                }

            },
            async decrement(key) {
                try {
                    const count = await cacheProvider.decr(key);
                    if (count <= 0) {
                        await cacheProvider.del(key);
                    }
                } catch (error) {
                    logger.error(error)
                }
            }
        }
    })
}
