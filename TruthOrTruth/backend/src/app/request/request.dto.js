import {Types} from "mongoose";
import z from "zod";

export const createRequestDTO = z.strictObject({
    messageId : z.string().refine((v) => Types.ObjectId.isValid(v))
})

