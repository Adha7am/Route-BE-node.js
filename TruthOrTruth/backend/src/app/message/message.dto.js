import { Types } from "mongoose";
import z from "zod";

export const sendMessageDTO = z.strictObject({
    content : z.string().min(1).max(200).trim(),
    receiver : z.string().trim().refine((value) => Types.ObjectId.isValid(value)),
    isAnon: z.stringbool()
})

export const deleteMessageDTO = z.strictObject({
    messageId : z.string().trim().refine((value) => Types.ObjectId.isValid(value), 'invalid messageId')
})

export const getMessagesQueryDTO = z.strictObject({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(20),
})

