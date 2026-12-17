import { Schema, model } from "mongoose";

const messageSchema = new Schema({
    content: {
        type: String,
        required: true,
        trim: true,
        minlength: 1,
        maxlength: 200
    },
    receiver: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    isAnon: {
        type: Boolean,
        required: true,
        default: false
    },
    sender: {
        type: Schema.Types.ObjectId,
        ref: 'User',
    },
    isDeleted: {
        type: Boolean,
        default: false
    },
    isRequested : Boolean
}, {
    timestamps: true
})

export const Message = model('Message', messageSchema)