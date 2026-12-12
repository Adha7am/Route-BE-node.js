import * as requestRepo from './request.repo.js'
import { logger } from '../../pkg/logger/logger.js'
import { AppError } from '../../lib/error/AppError.js'
import { findMessageById, revealMessageSender, setRequestedMessage } from '../message/message.repo.js'

export async function createRequest({ from, messageId }) {
    //get message
    const message = await findMessageById({ receiver: from, messageId })
    logger.info("message : ", message)

    //check if message exists
    if (!message) throw new AppError('no message was found', 404)
    if (message.isRequested) throw new AppError('message already requested', 404)

    //create request
    const request = await requestRepo.createRequest({ from, to: message.sender, messageId })

    //set message isRequested
    await setRequestedMessage({ messageId: message._id })

    return request
}

export async function updateRequestStatus({ requestId, to, status }) {
    //check request existence
    const request = await requestRepo.findRequestById({ requestId, to })
    if (!request) throw new AppError('Request not found', 404)

    //customize an error for each
    if (request.status === 'rejected') throw new AppError('request aleready rejected', 404)
    if (request.status === 'accepted') throw new AppError('request aleready accepted', 404)

    //updateRequest
    const updatedRequest = await requestRepo.updateRequestStatus({ requestId, to, status })
    logger.info('request', updatedRequest)
    
    //only change isAnon to false if reuest is accepted
    if (status == 'accepted') return revealMessageSender({ messageId: updatedRequest.messageId })

    return updatedRequest
}

export async function getRequests(userId, type) {
    const filter = type === 'in' ? { to: userId } : { from: userId };
    return requestRepo.getRequests(filter)
}