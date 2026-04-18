/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Player {
  id: string | number;
  name: string;
  rating: number;
  position: 'ST' | 'LW' | 'RW' | 'CM' | 'CAM' | 'CDM' | 'MID' | 'DEF' | 'CB' | 'GK';
  base_price: number;
  purchasePrice?: number;
  image?: string; // We'll randomly assign images or seed based on name in frontend
  stats?: any;
  club?: string;
  nation?: string;
}

export interface User {
  socketId: string;
  username: string;
  coins: number;
  squad: Player[];
  isHost: boolean;
}

export interface AuctionState {
  status: 'waiting' | 'bidding' | 'ended';
  currentPlayer: Player | null;
  currentBid: number;
  highestBidder: string | null;
  timer: number;
  playersRemaining: number;
  soldPlayers: { player: Player; winner: string; price: number }[];
  unsoldPlayers: Player[];
}

export interface RoomState {
  code: string;
  hostSocketId: string;
  users: User[];
  auction: AuctionState | null;
}

export type Screen = 'lobby' | 'waiting' | 'live-bid' | 'my-squad' | 'rankings';
