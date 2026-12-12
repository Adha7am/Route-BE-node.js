import { Router } from 'express'
import authRouter from './app/auth/auth.route.js'
import userRouter from './app/user/user.route.js'
import messageRouter from './app/message/message.route.js'
import { idempotency } from './lib/idempotency/idempotency.js'
import requestRouter from './app/request/request.route.js'


export const router = new Router()

//routes
router.use('/auth', authRouter)
router.use('/user', userRouter)
router.use('/message', messageRouter)
router.use('/request', requestRouter)


