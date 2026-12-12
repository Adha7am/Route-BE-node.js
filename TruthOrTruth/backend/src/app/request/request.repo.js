import { Request } from "./request.model.js";

export async function createRequest({ from, to, messageId }) {
    return Request.create({ from, to, messageId })
}

// filter by requestId: AND to: to prevent non authorized user access
export async function updateRequestStatus({ requestId, to, status }) {
    return Request.findOneAndUpdate({ _id: requestId, to }, { status }, { returnDocument: "after" })
}

export async function findRequestById(id) {
    return Request.findById(id)
}

export async function findRequestByMessage({ from, messageId }) {
    return Request.findOne({ from, messageId })
}
