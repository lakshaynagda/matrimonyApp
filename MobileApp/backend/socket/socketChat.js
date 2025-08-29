const Chat = require('../models/Chat');

module.exports = (io) => {
  io.on('connection', (socket) => {
    socket.on('join', (userPhone) => socket.join(userPhone));

    socket.on('getChatList', async (userPhone, cb) => {
      const chats = await Chat.find({ users: userPhone }).sort({ 'lastMessage.timestamp': -1 });
      cb(chats.map(chat => {
        const otherUser = chat.users.find(u => u !== userPhone);
        return {
          _id: chat.chatId,
          users: chat.users,
          otherUserName: otherUser,
          lastMessage: chat.lastMessage,
          unreadCount: chat.unreadCount.get(userPhone) || 0
        };
      }));
    });

    socket.on('sendMessage', async (msg, cb) => {
      if (!msg?.receiver || !msg?.sender || !msg?.chatId || !msg?.text) {
        console.error('❌ Invalid message payload:', msg);
        return cb({ error: 'Invalid message format' });
      }

      let chat = await Chat.findOne({ chatId: msg.chatId });

      if (!chat) {
        chat = new Chat({
          chatId: msg.chatId,
          users: [msg.sender, msg.receiver],
          messages: [],
          lastMessage: {},
          unreadCount: new Map()
        });
      }

      const newMsg = {
        sender: msg.sender,
        receiver: msg.receiver,
        text: msg.text,
        timestamp: new Date(),
        status: 'sent'
      };

      chat.messages.push(newMsg);
      chat.lastMessage = {
        text: msg.text,
        timestamp: newMsg.timestamp,
        sender: msg.sender,
        status: 'sent'
      };

      const count = chat.unreadCount.get(String(msg.receiver)) || 0;
      chat.unreadCount.set(String(msg.receiver), count + 1);

      await chat.save();

      io.to(msg.receiver).emit('receiveMessage', { ...newMsg, chatId: msg.chatId });
      cb(newMsg);
    });


    socket.on('markAsRead', async ({ chatId, userPhone }) => {
      const chat = await Chat.findOne({ chatId });
      if (!chat) return;

      chat.messages.forEach(m => {
        if (m.receiver === userPhone && m.status !== 'read') m.status = 'read';
      });

      chat.unreadCount.set(userPhone, 0);
      await chat.save();
    });

    socket.on('disconnect', () => console.log('❌ Socket disconnected'));
  });
};
