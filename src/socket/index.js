const socketsByUserId = new Map();

function initSocket(io) {
  io.on('connection', (socket) => {
    // Client should emit: socket.emit('register', { userId })
    socket.on('register', ({ userId }) => {
      if (!userId) return;
      socketsByUserId.set(String(userId), socket);
    });

    socket.on('disconnect', () => {
      for (const [userId, s] of socketsByUserId.entries()) {
        if (s.id === socket.id) socketsByUserId.delete(userId);
      }
    });
  });
}

function emitToUser(io, userId, event, payload) {
  if (!userId) return;
  const socket = socketsByUserId.get(String(userId));
  if (socket) socket.emit(event, payload);
}

module.exports = { initSocket, emitToUser };

