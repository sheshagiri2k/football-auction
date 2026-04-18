const { serializeRoom } = require("./roomService");

const TIMER_DURATION = 10; // seconds
const EXTEND_THRESHOLD = 2; // extend if bid in last N seconds
const EXTEND_DURATION = 5; // extend to N seconds

/**
 * Start auctioning the next player in the pool.
 * Returns the player or null if no players remain.
 */
function auctionNextPlayer(room, io) {
  const auction = room.auctionState;

  // Clear any existing timer
  if (auction.timerInterval) {
    clearInterval(auction.timerInterval);
    auction.timerInterval = null;
  }

  // No more players → end the auction
  if (auction.playerPool.length === 0) {
    auction.status = "ended";
    auction.currentPlayer = null;
    io.to(room.code).emit("auction_ended", {
      results: getResults(room),
    });
    return null;
  }

  // Pop next player
  const player = auction.playerPool.shift();
  auction.currentPlayer = player;
  auction.currentBid = player.base_price;
  auction.highestBidder = null;
  auction.timer = TIMER_DURATION;
  auction.status = "bidding";

  // Broadcast the new player
  io.to(room.code).emit("new_player", {
    player,
    startingBid: player.base_price,
    timer: TIMER_DURATION,
  });

  // Start countdown
  startTimer(room, io);

  return player;
}

/**
 * Start / restart the countdown timer for the current player.
 */
function startTimer(room, io) {
  const auction = room.auctionState;

  if (auction.timerInterval) {
    clearInterval(auction.timerInterval);
  }

  auction.timerInterval = setInterval(() => {
    auction.timer -= 1;

    io.to(room.code).emit("timer_update", {
      timer: auction.timer,
      currentBid: auction.currentBid,
      highestBidder: auction.highestBidder
        ? room.users.get(auction.highestBidder)?.username || null
        : null,
    });

    if (auction.timer <= 0) {
      clearInterval(auction.timerInterval);
      auction.timerInterval = null;
      resolveCurrentPlayer(room, io);
    }
  }, 1000);
}

/**
 * Resolve the current player: assign to winner or mark unsold.
 */
function resolveCurrentPlayer(room, io) {
  const auction = room.auctionState;
  const player = auction.currentPlayer;

  if (auction.highestBidder) {
    const winner = room.users.get(auction.highestBidder);
    if (winner) {
      winner.coins -= auction.currentBid;
      winner.squad.push({
        ...player,
        purchasePrice: auction.currentBid,
      });

      auction.soldPlayers.push({
        player,
        winner: winner.username,
        price: auction.currentBid,
      });

      io.to(room.code).emit("player_sold", {
        player,
        winner: winner.username,
        price: auction.currentBid,
      });
    }
  } else {
    // No bids — unsold
    auction.unsoldPlayers.push(player);

    io.to(room.code).emit("player_sold", {
      player,
      winner: null,
      price: 0,
    });
  }

  // Broadcast updated room state
  io.to(room.code).emit("room_updated", serializeRoom(room));

  // Small delay before next player for UX
  setTimeout(() => {
    auctionNextPlayer(room, io);
  }, 2000);
}

/**
 * Process a bid from a user.
 * Returns { success, error? }
 */
function placeBid(room, socketId, bidAmount) {
  const auction = room.auctionState;

  if (!auction || auction.status !== "bidding") {
    return { success: false, error: "No active auction" };
  }

  const user = room.users.get(socketId);
  if (!user) {
    return { success: false, error: "User not found in room" };
  }

  // Validate bid amount is a valid increment (+5 or +10)
  const increment = bidAmount - auction.currentBid;
  if (![5, 10].includes(increment)) {
    return { success: false, error: "Bid must be +5 or +10 above current bid" };
  }

  if (bidAmount <= auction.currentBid) {
    return { success: false, error: "Bid must be higher than current bid" };
  }

  if (user.coins < bidAmount) {
    return { success: false, error: "Not enough coins" };
  }

  // Prevent bidding against yourself
  if (auction.highestBidder === socketId) {
    return { success: false, error: "You are already the highest bidder" };
  }

  // Valid bid — update state
  auction.currentBid = bidAmount;
  auction.highestBidder = socketId;

  // Bonus: extend timer if bid in last 2 seconds
  if (auction.timer <= EXTEND_THRESHOLD) {
    auction.timer = EXTEND_DURATION;
  } else {
    auction.timer = TIMER_DURATION;
  }

  return { success: true };
}

/**
 * Build final results for a room.
 */
function getResults(room) {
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

  return {
    roomCode: room.code,
    users,
    soldPlayers: room.auctionState?.soldPlayers || [],
    unsoldPlayers: room.auctionState?.unsoldPlayers || [],
  };
}

module.exports = {
  auctionNextPlayer,
  placeBid,
  getResults,
};
