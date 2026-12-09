
import { AppError } from '../../lib/error/AppError.js'
import { getUserOrThrow } from '../user/user.helper.js'
import * as messageRepo from './message.repo.js'

export async function sendMessage(content, receiver, sender, isAnon) {

    await getUserOrThrow({id : receiver})

    return messageRepo.sendMessage(content, receiver, sender, isAnon)
}

export async function getMessagesByReceiver(receiver) {
    return messageRepo.getMessagesByReceiver(receiver)
}



export async function hardDeleteMessage(msgId, receiver){
    const result = await messageRepo.hardDeleteMessage(msgId, receiver)
    if(result.deletedCount === 0) throw new AppError('Message Not Found', 404)
    return result
}

export async function softDeleteMessage(msgId, receiver){
    const result = await messageRepo.softDeleteMessage(msgId, receiver)
    if(!result) throw new AppError('Message Not Found', 404)
    return result
}