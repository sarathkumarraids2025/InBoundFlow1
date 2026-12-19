import { io, Socket } from 'socket.io-client';
import { API_ORIGIN, TOKEN_KEY } from './api';

export const connectSocket = (): Socket =>
  io(API_ORIGIN || undefined, {
    auth: { token: localStorage.getItem(TOKEN_KEY) },
    reconnectionAttempts: Infinity,
    reconnectionDelay: 2000,
  });
