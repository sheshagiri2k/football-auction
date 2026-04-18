const express = require("express");
const {
  createRoom,
  joinRoom,
  getRoom,
  serializeRoom,
  initAuction,
  findRoomBySocket,
} = require("../services/roomService");
const { auctionNextPlayer, placeBid, getResults } = require("../services/auctionService");

/**
 * Create the Express router with REST API endpoints.
 * Accepts an `io` (Socket.io server) instance for emitting events.
 */
function createRouter(io) {
  const router = express.Router();

  // ─── POST /create-room ──────────────────────────────────────────────
  router.post("/create-room", (req, res) => {
    const { username } = req.body;
    if (!username || typeof username !== "string") {
      return res.status(400).json({ error: "username is required" });
    }

    // We create the room with a placeholder socketId.
    // The real socket association happens on socket connect.
    const placeholderId = `http-${Date.now()}`;
    const room = createRoom(placeholderId, username.trim());

    res.json({
      success: true,
      roomCode: room.code,
      message: `Room created. Connect via Socket.io and join room ${room.code}`,
    });
  });

  // ─── POST /join-room ───────────────────────────────────────────────
  router.post("/join-room", (req, res) => {
    const { roomCode, username } = req.body;
    if (!roomCode || !username) {
      return res.status(400).json({ error: "roomCode and username are required" });
    }

    try {
      const room = joinRoom(roomCode.toUpperCase(), `http-${Date.now()}`, username.trim());
      res.json({
        success: true,
        room: serializeRoom(room),
      });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  // ─── POST /start-auction ───────────────────────────────────────────
  router.post("/start-auction", (req, res) => {
    const { roomCode } = req.body;
    if (!roomCode) {
      return res.status(400).json({ error: "roomCode is required" });
    }

    const room = getRoom(roomCode.toUpperCase());
    if (!room) return res.status(404).json({ error: "Room not found" });

    if (room.auctionState?.status === "bidding") {
      return res.status(400).json({ error: "Auction already in progress" });
    }

    initAuction(room);
    io.to(room.code).emit("auction_started", {
      message: "The auction is starting!",
      totalPlayers: room.auctionState.playerPool.length,
    });

    // Start auctioning the first player after a brief delay
    setTimeout(() => {
      auctionNextPlayer(room, io);
    }, 1500);

    res.json({
      success: true,
      message: "Auction started",
      totalPlayers: room.auctionState.playerPool.length,
    });
  });

  // ─── POST /place-bid ───────────────────────────────────────────────
  router.post("/place-bid", (req, res) => {
    const { roomCode, socketId, bidAmount } = req.body;
    if (!roomCode || !socketId || bidAmount == null) {
      return res.status(400).json({ error: "roomCode, socketId, and bidAmount are required" });
    }

    const room = getRoom(roomCode.toUpperCase());
    if (!room) return res.status(404).json({ error: "Room not found" });

    const result = placeBid(room, socketId, Number(bidAmount));
    if (!result.success) {
      return res.status(400).json({ error: result.error });
    }

    const user = room.users.get(socketId);
    io.to(room.code).emit("bid_placed", {
      bidder: user?.username || "Unknown",
      amount: Number(bidAmount),
      timer: room.auctionState.timer,
    });

    io.to(room.code).emit("room_updated", serializeRoom(room));

    res.json({ success: true, currentBid: Number(bidAmount) });
  });

  // ─── GET /room/:id ─────────────────────────────────────────────────
  router.get("/room/:id", (req, res) => {
    const room = getRoom(req.params.id.toUpperCase());
    if (!room) return res.status(404).json({ error: "Room not found" });
    res.json(serializeRoom(room));
  });

  // ─── GET /results ──────────────────────────────────────────────────
  router.get("/results", (req, res) => {
    const { roomCode } = req.query;
    if (!roomCode) {
      return res.status(400).json({ error: "roomCode query param required" });
    }

    const room = getRoom(roomCode.toUpperCase());
    if (!room) return res.status(404).json({ error: "Room not found" });

    res.json(getResults(room));
  });

  return router;
}

module.exports = createRouter;
