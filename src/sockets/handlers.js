const {
  createRoom,
  joinRoom,
  leaveRoom,
  getRoom,
  findRoomBySocket,
  serializeRoom,
  initAuction,
} = require("../services/roomService");
const { auctionNextPlayer, placeBid } = require("../services/auctionService");

/**
 * Register all Socket.io event handlers.
 */
function registerSocketHandlers(io) {
  io.on("connection", (socket) => {
    console.log(`⚡ Socket connected: ${socket.id}`);

    // ─── Create Room ───────────────────────────────────────────────
    socket.on("create_room", ({ username }, callback) => {
      const room = createRoom(socket.id, username.trim());
      socket.join(room.code);
      console.log(`🏠 Room ${room.code} created by ${username}`);

      const data = serializeRoom(room);
      if (callback) callback({ success: true, room: data });
      io.to(room.code).emit("room_updated", data);
    });

    // ─── Join Room ─────────────────────────────────────────────────
    socket.on("join_room", ({ roomCode, username }, callback) => {
      try {
        const room = joinRoom(roomCode.toUpperCase(), socket.id, username.trim());
        socket.join(room.code);
        console.log(`👤 ${username} joined room ${room.code}`);

        const data = serializeRoom(room);
        io.to(room.code).emit("user_joined", {
          username: username.trim(),
          socketId: socket.id,
        });
        io.to(room.code).emit("room_updated", data);
        if (callback) callback({ success: true, room: data });
      } catch (err) {
        if (callback) callback({ success: false, error: err.message });
      }
    });

    // ─── Start Auction ─────────────────────────────────────────────
    socket.on("start_auction", ({ roomCode }, callback) => {
      const room = getRoom(roomCode.toUpperCase());
      if (!room) {
        if (callback) callback({ success: false, error: "Room not found" });
        return;
      }

      if (room.hostSocketId !== socket.id) {
        if (callback) callback({ success: false, error: "Only the host can start the auction" });
        return;
      }

      if (room.auctionState?.status === "bidding") {
        if (callback) callback({ success: false, error: "Auction already in progress" });
        return;
      }

      initAuction(room);
      io.to(room.code).emit("auction_started", {
        message: "The auction is starting!",
        totalPlayers: room.auctionState.playerPool.length,
      });

      setTimeout(() => {
        auctionNextPlayer(room, io);
      }, 1500);

      if (callback) callback({ success: true });
    });

    // ─── Place Bid ─────────────────────────────────────────────────
    socket.on("place_bid", ({ roomCode, bidAmount }, callback) => {
      const room = getRoom(roomCode.toUpperCase());
      if (!room) {
        if (callback) callback({ success: false, error: "Room not found" });
        return;
      }

      const result = placeBid(room, socket.id, Number(bidAmount));
      if (!result.success) {
        if (callback) callback({ success: false, error: result.error });
        return;
      }

      const user = room.users.get(socket.id);
      io.to(room.code).emit("bid_placed", {
        bidder: user?.username || "Unknown",
        amount: Number(bidAmount),
        timer: room.auctionState.timer,
      });

      io.to(room.code).emit("room_updated", serializeRoom(room));
      if (callback) callback({ success: true, currentBid: Number(bidAmount) });
    });

    // ─── Disconnect ────────────────────────────────────────────────
    socket.on("disconnect", () => {
      console.log(`🔌 Socket disconnected: ${socket.id}`);
      const result = leaveRoom(socket.id);
      if (result?.room) {
        io.to(result.room.code).emit("room_updated", serializeRoom(result.room));
      }
    });
  });
}

module.exports = registerSocketHandlers;
