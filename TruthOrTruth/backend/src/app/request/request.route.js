import {Router} from 'express'
import authGuard from '../auth/auth.guard.js'
import asyncHandler from '../../lib/error/async-err-handling-wrapper.js'
import * as requestController from './request.controller.js'

const requestRouter = new Router()

requestRouter.post('/', authGuard, asyncHandler(requestController.createRequest))
requestRouter.patch('/', authGuard, asyncHandler(requestController.updateRequestStatus))

requestRouter.get('/', authGuard, asyncHandler(requestController.getRequests))

export default requestRouter