import { logger } from '../../pkg/logger/logger.js'
import { validateBody } from '../../pkg/validation/validation.js'
import { deleteMessageDTO, getMessagesQueryDTO, sendMessageDTO } from './message.dto.js'
import * as messageService from './message.service.js'

export async function sendMessage(req, res, next) {

    const data = validateBody(sendMessageDTO, req.body)
    const { content, receiver, isAnon } = data

    //getting user-id from token via authGuard when req is coming from /public
    const sender = req.user?.id;

    const message = await messageService.sendMessage(content, receiver, sender, isAnon)

    res.status(201).json({
        message: 'message sent successfully',
        success: true,
        data: message
    })
}

export async function getMessagesByReceiver(req, res, next) {
    //no need to check user existence here since we already checked at authGuard
    const pagination = validateBody(getMessagesQueryDTO, req.query)
    const messages = await messageService.getMessagesByReceiver(req.user.id, pagination)

    res.status(200).json({
        success: true,
        data: messages
    })
}

export async function hardDeleteMessage(req, res, next) {

    const { messageId} = validateBody(deleteMessageDTO, req.params)

    const deleted = await messageService.hardDeleteMessage(messageId, req.user.id)

    res.status(200).json({
        success: true,
        data: deleted
    })
}

export async function softDeleteMessage(req, res, next) {

    const { messageId } = validateBody(deleteMessageDTO, req.params)

    const deleted = await messageService.softDeleteMessage(messageId, req.user.id)

    res.status(200).json({
        message: 'message soft-deleted successfully',
        success: true,
        data: deleted
    })
}