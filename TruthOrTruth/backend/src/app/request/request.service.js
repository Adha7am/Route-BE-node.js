import * as requestRepo from './request.repo.js'
import { Message } from '../message/message.model.js'
import { logger } from '../../pkg/logger/logger.js'
import { AppError } from '../../lib/error/AppError.js'
import { setRequestedMessage } from '../message/message.repo.js'

export async function createRequest({ from, messageId }) {

    //get message
    const message = await Message.findOne({ receiver: from, _id: messageId })
    logger.info("message : ", message)

    //check if message exists
    if (!message) throw new AppError('no message was found', 404)
    if(message.isRequested) throw new AppError('message already requested', 404)
    
    //create request
    const request = await requestRepo.createRequest({ from, to : message.sender, messageId })

    //set message isRequested
    await setRequestedMessage({messageId : message._id})

    return request
}

export async function updateRequestStatus({requestId, status}){
    return
}