
import { Message } from './message.model.js'

export async function sendMessage(content, receiver, sender, isAnon) {
    const message = await Message.create({
        content,
        receiver,
        sender,
        isAnon
    })
    return Message.findById(message._id).populate('sender receiver', 'email')
}

export async function getMessagesByReceiver(receiver, { page = 1, limit = 20 } = {}) {
    const skip = (page - 1) * limit
    return Message.find({ receiver, isDeleted: false }).skip(skip).limit(limit)
}

export async function hardDeleteMessage(messageId, receiver) {
    return Message.deleteOne({ _id: messageId, receiver })
}

export async function softDeleteMessage(msgId, receiver) {
    return Message.findOneAndUpdate(
        { _id: msgId, receiver, isDeleted: false },
        { isDeleted: true },
        { returnDocument: 'after' }
    )
}

export async function setRequestedMessage({ messageId }) {
    return Message.findOneAndUpdate(
        { _id: messageId, isDeleted: false },
        { isRequested: true },
        { returnDocument: 'after' }
    )
}


//using $set is better and safer, should refactor my code to do that
export async function revealMessageSender({ messageId }) {
   return Message.findOneAndUpdate(
        { _id: messageId, isAnon: true },
        { $set: { isAnon: false } },
        { returnDocument: 'after' } 
    );
}

export async function findMessageById({ messageId, receiver, sender, isDeleted = false }) {
    const filter = {
        _id: messageId,
        isDeleted,
        ...(receiver !== undefined && { receiver }),
        ...(sender !== undefined && { sender }),
    }
    return Message.findOne(filter)
}
