import { Types } from "mongoose";
import z from "zod";

export const sendMessageDTO = z.strictObject({
    content : z.string().min(1).max(100).trim(),
    receiver : z.string().trim().refine((value) => Types.ObjectId.isValid(value)),
    isAnon: z.stringbool()
})

export const deleteMessageDTO = z.strictObject({
    messageId : z.string().trim().refine((value) => Types.ObjectId.isValid(value), 'invalid messageId')
})


