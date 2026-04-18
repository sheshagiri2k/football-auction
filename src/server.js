const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const createRouter = require("./routes/api");
const registerSocketHandlers = require("./sockets/handlers");

const PORT = process.env.PORT || 3000;

// ─── Express Setup ──────────────────────────────────────────────────
const app = express();
app.use(cors());
app.use(express.json());

// ─── HTTP & Socket.io Setup ─────────────────────────────────────────
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

// ─── Routes ─────────────────────────────────────────────────────────
app.use("/api", createRouter(io));

// Health check
app.get("/", (req, res) => {
  res.json({
    name: "Football Auction API",
    version: "1.0.0",
    status: "running",
    endpoints: {
      "POST /api/create-room": "Create a new auction room",
      "POST /api/join-room": "Join an existing room",
      "POST /api/start-auction": "Start the auction (host only)",
      "POST /api/place-bid": "Place a bid on the current player",
      "GET  /api/room/:id": "Get room state",
      "GET  /api/results?roomCode=": "Get auction results",
    },
    socket_events: [
      "create_room",
      "join_room",
      "start_auction",
      "place_bid",
      "user_joined",
      "room_updated",
      "auction_started",
      "new_player",
      "bid_placed",
      "timer_update",
      "player_sold",
      "auction_ended",
    ],
  });
});

// ─── Socket.io Handlers ─────────────────────────────────────────────
registerSocketHandlers(io);

// ─── Start Server ───────────────────────────────────────────────────
server.listen(PORT, () => {
  console.log(`\n⚽ Football Auction Server running on http://localhost:${PORT}\n`);
});
