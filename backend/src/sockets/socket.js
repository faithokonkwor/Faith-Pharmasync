let io;
const initSocket = (server, corsOrigin) => {
  io = require('socket.io')(server, { cors: { origin: corsOrigin, credentials: true } });
  io.on('connection', (socket) => {
    socket.on('join:branch', (branch) => socket.join(`branch:${branch}`));
    socket.on('disconnect', () => {});
  });
  return io;
};
const emitToAdmins = (event, payload) => io && io.emit(event, payload);
const emitInventory = (branch, payload) => io && io.to(`branch:${branch}`).emit('inventory:update', payload);
module.exports = { initSocket, emitToAdmins, emitInventory };
