import * as z from 'zod'

export const registerDTO = z.strictObject({
    name: z.string().trim().min(3).max(20),
    email: z.email().trim().toLowerCase(),
    password: z.string().trim().min(8).max(16),
    gender: z.enum(['male', 'female', 'unknown']).default('unknown'),
    dob: z.coerce.date().max(new Date(), "Date of birth cannot be in the future").optional()
})

export const loginDTO = z.strictObject({
    email: z.email().trim().toLowerCase(),
    password: z.string().trim().min(8).max(16)
})

export const sendOtpDTO = z.strictObject({
    email: z.email().trim().toLowerCase()
})

export const resetPasswordDTO = z.strictObject({
    email: z.email().trim().toLowerCase(),
    newPassword: z.string().trim().min(8).max(16),
    code: z.string().trim().length(6)
})

export const verifyUserDTO = z.strictObject({
    email: z.email().trim().toLowerCase(),
    code: z.string().trim().length(6)
})

export const googleLoginDTO = z.strictObject({
    credential: z.string().trim().min(1)
})
