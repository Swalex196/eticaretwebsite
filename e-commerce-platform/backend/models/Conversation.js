import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  sender: { type: String, enum: ['user', 'support'], required: true },
  text: { type: String, required: true },
  timestamp: { type: String, default: () => new Date().toISOString() },
  read: { type: Boolean, default: true }
});

const conversationSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  subject: { type: String, required: true },
  lastMessage: { type: String },
  lastMessageTimestamp: { type: String },
  unreadCount: { type: Number, default: 0 },
  messages: [messageSchema]
}, {
  timestamps: true
});

export default mongoose.model('Conversation', conversationSchema);
