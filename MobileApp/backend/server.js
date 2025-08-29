// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const port = 3000;
const adRoutes = require('./routes/ads');

app.use('/api/ads', adRoutes);
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/Matrimony', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Error:', err));

// Existing routes
app.use('/api/account', require('./routes/Account'));
app.use('/api/add', require('./routes/Profiles'));
app.use('/api/getdata', require('./routes/Datafetch'));

// Socket setup
const server = http.createServer(app);
const io = socketIo(server, { cors: { origin: '*' } });

require('./socket/notificationSocket')(io);  // Leave existing code intact
require('./socket/socketChat')(io);          // Our chat logic

app.get('/', (req, res) => res.send('Server Running...'));

server.listen(port, () => console.log(`🚀 Server running on http://localhost:${port}`));






































// // 🧩 Import core modules
// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const http = require('http');
// const socketIo = require('socket.io');

// // 🗂️ Import your MongoDB message model
// // const Message = require('./models/chatschema');

// // 🚀 Initialize Express
// const app = express();
// const port = 3000;

// // 🔐 Middleware
// app.use(cors()); // Enable CORS for frontend
// app.use(express.json()); // Parse JSON request bodies

// // 🌐 Connect to MongoDB
// mongoose.connect('mongodb://localhost:27017/Matrimony')
// .then(() => console.log('🟢 MongoDB connected successfully'))
// .catch((err) => console.error('🔴 MongoDB connection error:', err));

// // 📁 Import and use route files (for account, profile, etc.)
// const accountRoutes = require('./routes/Account');
// const addProfileRoutes = require('./routes/Profiles');
// const getRoutes = require('./routes/Datafetch');

// app.use('/api/account', accountRoutes);
// app.use('/api/add', addProfileRoutes);
// app.use('/api/getdata', getRoutes);

// // 🧪 Test route
// app.get('/', (req, res) => {
//   res.send('Welcome to the Matrimony server!');
// });



// // ==========================
// // ⚡ SOCKET.IO CHAT SECTION
// // ==========================

// // ✅ Create HTTP server to attach Socket.IO
// const server = http.createServer(app);
// const io = socketIo(server, { cors: { origin: '*' } });

// require('./socket/notificationSocket')(io);
// // ✅ Create a new Socket.IO server instance and allow CORS from any origin
// // const io = new Server(server, {
// //   cors: {
// //     origin: '*', 
// //     methods: ['GET', 'POST']
// //   }
// // });

// // ✅ Map to keep track of which socket is connected to which user (by phone number)
// // const connectedUsers = {}; 

// // 🧠 Handle Socket.IO connections
// // io.on('connection', (socket) => {
// //   console.log('🔌 A user connected:', socket.id);

//   // 📱 Listen for the phone number the user wants to associate with this socket
//   // socket.on('joinRoom', (phoneNumber) => {
//   //   socket.join(phoneNumber); 
//   //   connectedUsers[phoneNumber] = socket.id;
//   //   console.log(`📲 User with phone ${phoneNumber} joined their room`);
//   // });

//   // 💬 Handle sending messages
//   // socket.on('sendMessage', async ({ sender, receiver, text }) => {
//   //   try {
//   //     // ✅ Save the message to MongoDB
//   //     const message = new Message({
//   //       sender,
//   //       receiver,
//   //       text
//   //     });

//       // await message.save();

//       // ✅ Emit the message to the receiver (room = receiver's phone number)
//       // io.to(receiver).emit('newMessage', message);

//       // Also emit back to the sender to reflect instantly
//   //     io.to(sender).emit('newMessage', message);
//   //   } catch (err) {
//   //     console.error('💥 Failed to send message:', err);
//   //   }
//   // });

//   // 🔌 Handle disconnect
// //   socket.on('disconnect', () => {
// //     console.log('❌ A user disconnected:', socket.id);

// //     // 🧹 Clean up user map (optional)
// //     for (let phone in connectedUsers) {
// //       if (connectedUsers[phone] === socket.id) {
// //         delete connectedUsers[phone];
// //         break;
// //       }
// //     }
// //   });
// // });


// // ✅ Optional: REST API to get old messages between two users
// app.get('/api/messages/:sender/:receiver', async (req, res) => {
//   const { sender, receiver } = req.params;

//   try {
//     const messages = await Message.find({
//       $or: [
//         { sender, receiver },
//         { sender: receiver, receiver: sender }
//       ]
//     }).sort('timestamp');

//     res.status(200).json(messages);
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to fetch messages' });
//   }
// });


// // 🏁 Start the server
// app.listen(port, () => {
//   console.log(`Server running at http://localhost:${port}`);
// });















// // const express = require('express');
// // const app = express();
// // const mongoose = require('mongoose');
// // const port = 3000;
// // const cors = require('cors');


// // // --------------imports for chat syste--------------
// // // const server = http.createServer(app); // Create HTTP server
// // // const io = socketIo(server, { cors: { origin: '*' } }); // Attach Socket.IO
// // // const http = require('http');
// // // const socketIo = require('socket.io');



// // // Middleware to parse JSON requests
// // app.use(cors());   
// // app.use(express.json());


// // mongoose.connect('mongodb://localhost:27017/Matrimony')


// // // Root endpoint
// // app.get('/', (req, res) => {
// //   res.send('Welcome to the simple Express server!');
// // });


// // const accountRoutes = require('./routes/Account');
// // const addProfile = require('./routes/Profiles');
// // const getRoutes= require('./routes/Datafetch');
// // app.use('/api/account', accountRoutes);
// // app.use('/api/add',addProfile )
// // app.use('/api/getdata', getRoutes)
// // // Sample GET endpoint



// // // --- SOCKET.IO CHAT LOGIC ---
// // //require('./socket/socketChat')(io);


// // // Start the server
// // app.listen(port, () => {
// //   console.log(`Server running at http://localhost:${port}`);
// // });







// // // const express = require('express');

// // // const cors = require('cors');


// // // const app = express();
// // // app.use(cors());
// // // app.use(express.json());

// // // // Connect to your MongoDB



// // // const PORT = 3000;
// // // app.listen(PORT, () => console.log(`Server running on port ${PORT}`));