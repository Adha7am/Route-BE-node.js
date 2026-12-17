import asyncHandler from '../../lib/error/async-err-handling-wrapper.js'
import authGuard from '../auth/auth.guard.js'
import * as messageController from './message.controller.js'

import { Router } from 'express'
import { sendMessageLimiter } from './message.limiter.js'

const messageRouter = new Router()

messageRouter.post('/', sendMessageLimiter, asyncHandler(authGuard), asyncHandler(messageController.sendMessage))

messageRouter.get('/', asyncHandler(authGuard), asyncHandler(messageController.getMessagesByReceiver))

messageRouter.delete('/:messageId', asyncHandler(authGuard), asyncHandler(messageController.hardDeleteMessage))

messageRouter.patch('/:messageId/soft', asyncHandler(authGuard), asyncHandler(messageController.softDeleteMessage))


export default messageRouter