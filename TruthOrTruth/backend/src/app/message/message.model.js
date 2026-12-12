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

//to remove the sender identity from response when its anonymous
// this works with .lean() which returns plain JavaScript objects instead of Mongoose documents.
//not that im using at this version of the app but its to be safe to not leak sender ID when the messae is anonymous
// messageSchema.post(['find', 'findOne'], function (docs) {
//   const list = Array.isArray(docs) ? docs : docs ? [docs] : [];
//   for (const doc of list) {
//     if (doc?.isAnon) {
//       doc.sender = undefined;
//     }
//   }
// });

export const Message = model('Message', messageSchema)