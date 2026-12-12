import {Types} from "mongoose";
import z from "zod";

export const createRequestDTO = z.strictObject({
    messageId : z.string().refine((v) => Types.ObjectId.isValid(v))
})

export const updateRequestStatusDTO = z.strictObject({
    requestId : z.string().refine((v) => Types.ObjectId.isValid(v)),
    status : z.enum(['accepted', 'rejected'])
})

export const getRequestsDTO = z.strictObject({
    type : z.enum(['in', 'out'])
})

