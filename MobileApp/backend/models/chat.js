const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
  sender: String,
  receiver: String,
  text: String,
  timestamp: { type: Date, default: Date.now },
  status: { type: String, default: 'sent' }
});

const ChatSchema = new mongoose.Schema({
  chatId: {
    type: String,
    required: true,
    unique: true,
  },
  users: [String],
  messages: [MessageSchema],
  lastMessage: {
    text: String,
    timestamp: Date,
    sender: String,
    status: String
  },
  unreadCount: {
    type: Map,
    of: Number,
    default: {}
  }
});

module.exports = mongoose.model('Chat', ChatSchema);
