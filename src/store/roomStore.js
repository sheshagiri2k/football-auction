/**
 * In-memory store for all rooms.
 * Each room is keyed by its unique room code.
 *
 * Room schema:
 * {
 *   code:          string,
 *   hostSocketId:  string,
 *   users:         Map<socketId, { username, coins, squad }>,
 *   auctionState:  null | AuctionState,
 *   createdAt:     Date
 * }
 *
 * AuctionState schema:
 * {
 *   playerPool:       Array<Player>,   // remaining players to auction
 *   currentPlayer:    Player | null,
 *   currentBid:       number,
 *   highestBidder:    string | null,    // socketId
 *   timer:            number,           // seconds remaining
 *   timerInterval:    NodeJS.Timeout,
 *   soldPlayers:      Array<{ player, winner, price }>,
 *   unsoldPlayers:    Array<Player>,
 *   status:           'waiting' | 'bidding' | 'ended'
 * }
 */

const rooms = new Map();

module.exports = rooms;
