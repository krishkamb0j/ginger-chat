import jwt from 'jsonwebtoken';
import { Server } from 'socket.io';
import { corsOptions } from '../config/cors.js';
import User from '../models/User.js';

const activeSocketsByUser = new Map();

const setUserPresence = async (userId, isOnline, io) => {
  await User.findByIdAndUpdate(userId, {
    isOnline,
    ...(isOnline ? {} : { lastSeen: new Date() }),
  });

  io.emit('user:status', {
    userId,
    isOnline,
    ...(isOnline ? {} : { lastSeen: new Date().toISOString() }),
  });
};

export const createSocketServer = (httpServer) => {
  const io = new Server(httpServer, {
    cors: corsOptions,
    transports: ['websocket', 'polling'],
  });

  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error('Authentication required.'));

      const { userId } = jwt.verify(token, process.env.JWT_SECRET);
      socket.userId = userId;
      return next();
    } catch (_error) {
      return next(new Error('Invalid or expired session.'));
    }
  });

  io.on('connection', async (socket) => {
    const userId = socket.userId;
    socket.join(`user:${userId}`);

    const socketCount = (activeSocketsByUser.get(userId) || 0) + 1;
    activeSocketsByUser.set(userId, socketCount);
    if (socketCount === 1) await setUserPresence(userId, true, io);

    socket.on('typing:start', ({ recipientId }) => {
      if (recipientId) io.to(`user:${recipientId}`).emit('typing:start', { userId });
    });

    socket.on('typing:stop', ({ recipientId }) => {
      if (recipientId) io.to(`user:${recipientId}`).emit('typing:stop', { userId });
    });

    socket.on('disconnect', async () => {
      const remainingSockets = (activeSocketsByUser.get(userId) || 1) - 1;
      if (remainingSockets > 0) {
        activeSocketsByUser.set(userId, remainingSockets);
      } else {
        activeSocketsByUser.delete(userId);
        await setUserPresence(userId, false, io);
      }
    });
  });

  return io;
};
