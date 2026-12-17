import {Router} from 'express'
import * as authController from './auth.controller.js'
import { idempotency } from '../../lib/idempotency/idempotency.js'
import asyncHandler from '../../lib/error/async-err-handling-wrapper.js'
import {
    googleLoginLimiter,
    loginLimiter,
    otpLimiter,
    refreshLimiter,
    registerLimiter,
    resetPasswordLimiter,
    verifyUserLimiter,
} from './auth.limiter.js'

 const authRouter = new Router()

authRouter.get('/health', authController.checkHealth)


authRouter.post('/register', registerLimiter, asyncHandler(authController.register))

authRouter.patch('/verify', verifyUserLimiter, asyncHandler(authController.verifyUser))

authRouter.post('/login', loginLimiter, asyncHandler(authController.login))

authRouter.post('/login/google', googleLoginLimiter, asyncHandler(authController.loginWithGoogle));

authRouter.post('/otp', otpLimiter, asyncHandler(authController.sendOtp))

authRouter.patch('/reset-password', resetPasswordLimiter, asyncHandler(authController.resetPassword))

authRouter.post('/refresh', refreshLimiter, asyncHandler(authController.refresh))

authRouter.post('/logout', asyncHandler(authController.logout))


export default authRouter