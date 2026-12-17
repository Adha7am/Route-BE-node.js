import {Router} from 'express'
import authGuard from '../auth/auth.guard.js'
import asyncHandler from '../../lib/error/async-err-handling-wrapper.js'
import * as requestController from './request.controller.js'
import { createRequestLimiter, getRequestsLimiter, updateRequestStatusLimiter } from './request.limiter.js'

const requestRouter = new Router()

requestRouter.post('/', createRequestLimiter, asyncHandler(authGuard), asyncHandler(requestController.createRequest))
requestRouter.patch('/', updateRequestStatusLimiter, asyncHandler(authGuard), asyncHandler(requestController.updateRequestStatus))
requestRouter.get('/', getRequestsLimiter, asyncHandler(authGuard), asyncHandler(requestController.getRequests))

export default requestRouter