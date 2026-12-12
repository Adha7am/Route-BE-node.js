import { model, Schema } from 'mongoose'

const requestSchema = new Schema({
    status: {
        type: String,
        enum: ['pending', 'accepted', 'rejected'],
        required: true,
        default: 'pending'
    },
    from: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    to: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    messageId: {
        type: Schema.Types.ObjectId,
        ref: 'Message',
        required: true
    }
}, { timestamps: true })


requestSchema.index({ messageId: 1, from: 1 }, { unique: true });

export const Request = model('Request', requestSchema)