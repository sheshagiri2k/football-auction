const { v4: uuidv4 } = require("uuid");
const rooms = require("../store/roomStore");
const PLAYERS = require("../data/players");

/**
 * Generate a short 6-character room code.
 */
function generateRoomCode() {
  return uuidv4().slice(0, 6).toUpperCase();
}

/**
 * Create a new room and register the host.
 */
function createRoom(hostSocketId, username) {
  let code = generateRoomCode();
  // Avoid (extremely unlikely) collisions
  while (rooms.has(code)) code = generateRoomCode();

  const room = {
    code,
    hostSocketId,
    users: new Map(),
    auctionState: null,
    createdAt: new Date(),
  };

  room.users.set(hostSocketId, {
    username,
    coins: 100,
    squad: [],
  });

  rooms.set(code, room);
  return room;
}

/**
 * Add a user to an existing room.
 * Returns the room or throws an error string.
 */
function joinRoom(roomCode, socketId, username) {
  const room = rooms.get(roomCode);
  if (!room) throw new Error("Room not found");

  if (room.auctionState && room.auctionState.status !== "waiting") {
    throw new Error("Auction already in progress — cannot join");
  }

  // Prevent duplicate usernames in the same room
  for (const [, user] of room.users) {
    if (user.username === username) {
      throw new Error("Username already taken in this room");
    }
  }

  room.users.set(socketId, {
    username,
    coins: 100,
    squad: [],
  });

  return room;
}

/**
 * Remove a user from their room. Cleans up empty rooms.
 * Returns { room, wasHost } or null if no room found.
 */
function leaveRoom(socketId) {
  for (const [code, room] of rooms) {
    if (room.users.has(socketId)) {
      room.users.delete(socketId);
      const wasHost = room.hostSocketId === socketId;

      if (room.users.size === 0) {
        // Clean up auction timer if running
        if (room.auctionState?.timerInterval) {
          clearInterval(room.auctionState.timerInterval);
        }
        rooms.delete(code);
        return { room: null, wasHost };
      }

      // Transfer host if the host left
      if (wasHost) {
        room.hostSocketId = room.users.keys().next().value;
      }

      return { room, wasHost };
    }
  }
  return null;
}

/**
 * Get a room by code.
 */
function getRoom(roomCode) {
  return rooms.get(roomCode) || null;
}

/**
 * Find which room a socket belongs to.
 */
function findRoomBySocket(socketId) {
  for (const [, room] of rooms) {
    if (room.users.has(socketId)) return room;
  }
  return null;
}

/**
 * Serialize room data for API/socket responses.
 */
function serializeRoom(room) {
  if (!room) return null;

  const users = [];
  for (const [socketId, user] of room.users) {
    users.push({
      socketId,
      username: user.username,
      coins: user.coins,
      squad: user.squad,
      isHost: socketId === room.hostSocketId,
    });
  }

  const auction = room.auctionState
    ? {
        status: room.auctionState.status,
        currentPlayer: room.auctionState.currentPlayer,
        currentBid: room.auctionState.currentBid,
        highestBidder: room.auctionState.highestBidder
          ? room.users.get(room.auctionState.highestBidder)?.username || null
          : null,
        timer: room.auctionState.timer,
        playersRemaining: room.auctionState.playerPool.length,
        soldPlayers: room.auctionState.soldPlayers.map((sp) => ({
          player: sp.player,
          winner: sp.winner,
          price: sp.price,
        })),
        unsoldPlayers: room.auctionState.unsoldPlayers,
      }
    : null;

  return {
    code: room.code,
    hostSocketId: room.hostSocketId,
    users,
    auction,
  };
}

/**
 * Initialize auction state for a room.
 */
function initAuction(room) {
  // Deep-copy and shuffle the player pool
  const pool = [...PLAYERS].sort(() => Math.random() - 0.5);

  room.auctionState = {
    playerPool: pool,
    currentPlayer: null,
    currentBid: 0,
    highestBidder: null,
    timer: 0,
    timerInterval: null,
    soldPlayers: [],
    unsoldPlayers: [],
    status: "waiting",
  };

  return room.auctionState;
}

module.exports = {
  createRoom,
  joinRoom,
  leaveRoom,
  getRoom,
  findRoomBySocket,
  serializeRoom,
  initAuction,
};
