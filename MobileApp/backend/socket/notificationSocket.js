module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('🔌 A user connected:', socket.id);

    socket.on('join', (userPhone) => {
      socket.join(userPhone);
      console.log(`📲 User with phone ${userPhone} joined their room`);
    });

    socket.on('sendNotification', (notification) => {
      console.log('🚨 sendNotification event received:', notification);
      io.emit('receiveNotification', notification);
      console.log('📢 Notification sent to all users!');
    });
  });
};