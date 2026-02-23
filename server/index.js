const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

// Connection
io.on('connection', (socket) => {
  console.log(`✅ User connected: ${socket.id}`);

  socket.on('user-joined', (username) => {
    const safeName =
      typeof username === 'string' && username.trim()
        ? username.trim().slice(0, 40)
        : 'Guest';

    socket.broadcast.emit('system-message', {
      text: `${safeName} entered the chat`,
    });
  });

  socket.on('chat-message', (msg) => {
    socket.broadcast.emit('chat-message', msg);
  });

  socket.on('typing', (user) => {
    socket.broadcast.emit('typing', user);
  });

  socket.on('disconnect', () => {
    console.log(`❌ User disconnected: ${socket.id}`);
  });
});

server.listen(3001, () => {
  console.log('✅ Server running on http://localhost:3001');
});
