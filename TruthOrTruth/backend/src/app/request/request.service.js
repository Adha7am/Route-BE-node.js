import * as requestRepo from './request.repo.js'
import { logger } from '../../pkg/logger/logger.js'
import { AppError } from '../../lib/error/AppError.js'
import { findMessageById, revealMessageSender, setRequestedMessage } from '../message/message.repo.js'
import { getUserOrThrow } from '../user/user.helper.js'

export async function createRequest({ from, messageId }) {
    //get message
    const message = await findMessageById({ receiver: from, messageId })
    logger.info("message : ", message)

    //check if message exists / isAnon / isRequested
    if (!message) throw new AppError('no message was found', 404)
    if (!message.isAnon) throw new AppError('message is not anonymous', 400)
    if (!message.sender) throw new AppError('message sender is unknown', 400)
    if (message.isRequested) throw new AppError('message already requested', 409)

    //check sender exists
    await getUserOrThrow({id : message.sender})

    //create request
    //try/catch to handle a race condition
    let request;
    try {
        request = await requestRepo.createRequest({ from, to: message.sender, messageId })
    } catch (error) {
        if (error.code === 11000) {
            throw new AppError('message already requested', 409)
        }
        throw error
    }

    //set message isRequested
    await setRequestedMessage({ messageId: message._id })

    return request
}

export async function updateRequestStatus({ requestId, to, status }) {
    //check request existence
    const request = await requestRepo.findRequestById({ requestId, to })
    if (!request) throw new AppError('Request not found', 404)

    //customize an error for each
    if (request.status === 'rejected') throw new AppError('request already rejected', 409)
    if (request.status === 'accepted') throw new AppError('request already accepted', 409)

    //update request
    const updatedRequest = await requestRepo.updateRequestStatus({ requestId, to, status })
    if (!updatedRequest) throw new AppError('request already processed', 409)
    logger.info('request', updatedRequest)

    //only reveal sender id if request is accepted
    if (status === 'accepted') await revealMessageSender({ messageId: updatedRequest.messageId })

    return updatedRequest
}

export async function getRequests(userId, type) {
    const filter = type === 'in' ? { to: userId } : { from: userId };
    return requestRepo.getRequests(filter)
}