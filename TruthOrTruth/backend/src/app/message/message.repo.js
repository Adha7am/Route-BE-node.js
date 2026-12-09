
import { Message } from './message.model.js'

export async function sendMessage(content, receiver, sender, isAnon) {
    return Message.create({
        content,
        receiver,
        sender,
        isAnon
    })
}

export async function getMessagesByReceiver(receiver) {
    return Message.find({receiver})
}

export async function hardDeleteMessage(msgId, receiver){
    return Message.deleteOne({_id:msgId, receiver})
}