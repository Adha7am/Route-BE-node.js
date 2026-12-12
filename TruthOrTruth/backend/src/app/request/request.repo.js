import { Request } from "./request.model.js";

export async function createRequest({from, to, messageId}) {
    return Request.create({from , to, messageId})
}