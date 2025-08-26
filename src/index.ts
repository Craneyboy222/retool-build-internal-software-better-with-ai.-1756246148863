import express from 'express';
import { createServer } from 'http';
import socketIO from 'socket.io';
import app from './app';

const PORT = process.env.PORT || 3000;
const server = createServer(app);
const io = new socketIO.Server(server);

io.on('connection', (socket) => {
  console.log('A user connected');
  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});