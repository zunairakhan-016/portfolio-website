import mongoose, { Document, Schema, Model } from 'mongoose';

export interface IMessage extends Document {
    name: string;
    email: string;
    subject: string;
    message: string;
    isRead: boolean;
}

const MessageSchema = new Schema<IMessage>(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, lowercase: true, trim: true },
        subject: { type: String, required: true },
        message: { type: String, required: true },
        isRead: { type: Boolean, default: false },
    },
    { timestamps: true }
);

const Message: Model<IMessage> = mongoose.models.Message || mongoose.model<IMessage>('Message', MessageSchema);
export default Message;
