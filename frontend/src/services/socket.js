import { io } from 'socket.io-client';
let socket;
export const connectSocket = (branch = 'main') => {
  socket = io(process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000', { transports: ['websocket'] });
  socket.emit('join:branch', branch);
  return socket;
};
export const getSocket = () => socket;
