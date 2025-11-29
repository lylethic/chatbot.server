import http from 'http';
import { Server as IOServer } from 'socket.io';
import jwt from 'jsonwebtoken';

let io: IOServer | null = null;

export function initRealtime(server: http.Server) {
  if (io) return io;

  io = new IOServer(server, {
    path: '/ws',
    cors: {
      origin: '*',
      methods: ['GET', 'POST'],
    },
  });

  // Redis adapter is optional for scaling; removed since no extra DBs required.

  // Basic auth middleware for socket connections (JWT in auth or query)
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token || socket.handshake.query?.token;
    if (!token) {
      return next(new Error('Authentication token required'));
    }

    try {
      const secret = process.env.JWT_SECRET || 'secret';
      const payload = jwt.verify(String(token), secret);
      socket.data.user = payload; // store decoded payload
      next();
    } catch (err: any) {
      console.warn('Socket auth failed', err?.message ?? String(err));
      next(new Error('Authentication error'));
    }
  });

  io.on('connection', (socket) => {
    const user = socket.data.user as any;
    if (user && user.id) {
      socket.join(`user:${user.id}`);
    }

    // Allow clients to join conversation rooms
    socket.on('joinConversation', (conversationId: string) => {
      socket.join(`conversation:${conversationId}`);
    });

    socket.on('leaveConversation', (conversationId: string) => {
      socket.leave(`conversation:${conversationId}`);
    });

    socket.on('disconnect', () => {
      // possible presence handling
    });
  });

  return io;
}

export function getIo() {
  if (!io) throw new Error('Realtime not initialized');
  return io;
}

export function getIoOrUndefined() {
  return io;
}

export function emitToUser(userId: string, event: string, payload: any) {
  try {
    if (!io) return;
    io.to(`user:${userId}`).emit(event, payload);
  } catch (err: any) {
    console.warn('emitToUser failed', err?.message ?? String(err));
  }
}

export function emitToConversation(
  conversationId: string,
  event: string,
  payload: any
) {
  try {
    if (!io) return;
    io.to(`conversation:${conversationId}`).emit(event, payload);
  } catch (err: any) {
    console.warn('emitToConversation failed', err?.message ?? String(err));
  }
}
