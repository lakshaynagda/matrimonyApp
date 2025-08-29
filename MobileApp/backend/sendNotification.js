const { io } = require('socket.io-client');
const socket = io('http://localhost:3000');

socket.on('connect', () => {
  console.log('✅ Connected to server');

  socket.emit('sendNotification', {
    id: Date.now().toString(),
    message: "This is to notify that aapko jaat  se bhar kiya jata hai get lost or else pay 500",
  });

  console.log('📤 Notification emitted');
  socket.disconnect();
});

socket.on('connect_error', (err) => {
  console.error('❌ Connection error:', err.message);
});
