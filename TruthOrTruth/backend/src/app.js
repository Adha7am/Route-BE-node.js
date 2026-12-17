
import express from 'express';
import cors from 'cors'
import { globalErrorHandler } from './lib/error/global-error-handler.js';
import { router } from './route.js';
import { correlationId } from './lib/correlationID/correlationId.js';
import { env } from './lib/config/env.js';
import helmet from 'helmet'
import cookieParser from 'cookie-parser'
import { generateLimiter } from './lib/utils/rate-limiter.js';


//app
export function createApp() {

    const app = express();

    //should only use when im using a reverse proxy, just experimenting 
    app.set("trust proxy", true)

    //cors policy
    app.use(cors({ origin: env.corsOrigin || '*', credentials: true }), helmet())
    //CORS specification explicitly forbids combining credentials :ture and origin : *, im just using them here for testing purposes

    app.use('/uploads', express.static('./uploads'))

    //parsing every response body
    app.use(express.json())
    app.use(cookieParser())

    //Attach a correlationId
    app.use(correlationId)

    //ratelimiting on each endpoint
    const appLimiter = generateLimiter({})

    //routes
    app.use('/api', appLimiter, router)

    //global error handler
    app.use(globalErrorHandler)

    return app
}