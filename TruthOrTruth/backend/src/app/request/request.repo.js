import { Request } from "./request.model.js";

export async function createRequest({ from, to, messageId }) {
    const request = await Request.create({ from, to, messageId })
    //clean the returned request, and dont expose sender id
    const { __v, updatedAt, to: sender, ...cleanRequest } = request.toObject();
    return cleanRequest;

}

// filter by requestId, to, and pending status to prevent unauthorized access and race conditions
export async function updateRequestStatus({ requestId, to, status }) {
    return Request.findOneAndUpdate({ _id: requestId, to, status: 'pending' }, { status }, { returnDocument: "after" })
}

export async function findRequestById({ requestId, from, to, messageId, status }) {
    const filter = {
        _id: requestId,
        ...(from !== undefined && { from }),
        ...(to !== undefined && { to }),
        ...(messageId !== undefined && { messageId }),
        ...(status !== undefined && { status }),
    }
    return Request.findOne(filter)
}

export async function findRequestByMessage({ from, messageId }) {
    return Request.findOne({ from, messageId })
}


//get incoming/outgoing requests
export async function getRequests({ to, from }) {
    const requests = to !== undefined
        ? await Request.find({ to }).populate('to from', 'email')
        : await Request.find({ from }).select('-to').populate('from', 'email');

    return requests
}

