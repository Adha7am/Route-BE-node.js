import asyncHandler from '../../lib/error/async-err-handling-wrapper.js'
import authGuard from '../auth/auth.guard.js'
import * as messageController from './message.controller.js'
import { Router } from 'express'
import { sendAnonMessageLimiter, sendPublicMessageLimiter } from './message.limiter.js'

const messageRouter = new Router()

//anon messages dont need auth gaurd
messageRouter.post('/', sendAnonMessageLimiter, asyncHandler(messageController.sendMessage))

messageRouter.post('/public', sendPublicMessageLimiter, asyncHandler(authGuard), asyncHandler(messageController.sendMessage))

messageRouter.get('/get-my-messages', asyncHandler(authGuard), asyncHandler(messageController.getMessagesByReceiver))

export default messageRouter