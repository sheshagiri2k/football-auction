/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Bell, Settings, Coins } from 'lucide-react';
import PlayerCard from '../components/PlayerCard';
import { motion } from 'motion/react';
import { useSocket } from '../store/SocketContext';

export default function LiveBid() {
  const { roomState, username, placeBid } = useSocket();

  if (!roomState || !roomState.auction) return null;

  const { auction, users } = roomState;
  const { currentPlayer, currentBid, timer, highestBidder, playersRemaining, status } = auction;

  const currentUser = users.find(u => u.username === username);
  const otherUsers = users.filter(u => u.username !== username).sort((a,b) => b.coins - a.coins);

  const canBid = currentUser && currentUser.coins > currentBid && highestBidder !== username;

  if (status === 'waiting') {
    return <div className="flex-1 flex items-center justify-center font-headline text-3xl font-black italic">Waiting for auction to start...</div>;
  }

  if (status === 'ended' || !currentPlayer) {
    return <div className="flex-1 flex items-center justify-center font-headline text-3xl font-black italic text-secondary">Auction Ended!</div>;
  }

  // Ensure player has an image
  const displayPlayer = {
    ...currentPlayer,
    image: currentPlayer.image || `https://picsum.photos/seed/${currentPlayer.name.replace(/\s+/g, '')}/600/800`,
    price: currentBid.toString(),
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 py-4">
      {/* Left Sidebar: Upcoming Info */}
      <aside className="hidden lg:flex w-72 flex-col gap-6">
        <h2 className="font-headline text-sm font-black text-on-surface-variant uppercase tracking-[0.2em]">Status</h2>
        <div className="flex flex-col gap-4">
          <div className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/10 text-center">
            <span className="font-headline text-5xl font-black text-primary drop-shadow-[0_0_20px_rgba(202,253,0,0.3)]">{playersRemaining}</span>
            <span className="block font-headline text-[10px] text-on-surface-variant uppercase tracking-widest mt-2">Players Remaining</span>
          </div>
          
          <h2 className="font-headline text-sm font-black text-on-surface-variant uppercase tracking-[0.2em] mt-4">Unsold Players</h2>
          <div className="flex flex-col gap-3">
             {auction.unsoldPlayers.length === 0 ? (
               <p className="text-sm font-bold text-on-surface-variant/50 italic">None yet</p>
             ) : (
               auction.unsoldPlayers.map((player) => (
                 <div key={player.id} className="flex justify-between items-center bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/10">
                   <span className="font-bold text-sm">{player.name}</span>
                   <span className="text-[10px] font-black bg-surface-container-highest px-2 py-1 rounded text-on-surface-variant">{player.position}</span>
                 </div>
               ))
             )}
          </div>
        </div>
      </aside>

      {/* Center: Auction Arena */}
      <section className="flex-1 flex flex-col items-center">
        {/* Timer */}
        <div className="text-center mb-8">
          <span className="font-headline text-[10px] text-secondary font-black uppercase tracking-[0.3em] mb-2 block">Time Remaining</span>
          <div className={`font-headline text-7xl font-black tracking-tighter leading-none ${timer <= 3 ? 'text-red-500 drop-shadow-[0_0_20px_rgba(239,68,68,0.5)]' : 'text-on-surface drop-shadow-[0_0_20px_rgba(0,207,252,0.3)]'}`}>
            00:{timer.toString().padStart(2, '0')}
          </div>
        </div>

        {/* Player Card */}
        <div className="mb-12 w-full max-w-sm">
          <PlayerCard player={displayPlayer} />
        </div>

        {/* Bidding Controls */}
        <div className="w-full max-w-sm flex flex-col gap-6">
          <div className="bg-surface-container-highest px-8 py-6 rounded-2xl border border-outline-variant/20 shadow-[0_20px_60px_rgba(0,0,0,0.4)] text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-container/5 to-transparent pointer-events-none" />
            <span className="font-headline text-[10px] text-on-surface-variant uppercase tracking-[0.2em] font-black mb-1 block">Current Bid</span>
            <div className="font-headline text-4xl font-black text-primary flex items-center justify-center gap-3">
              <Coins className="w-8 h-8 text-primary" />
              {currentBid}
            </div>
            <span className="font-body text-xs text-secondary font-bold mt-2 block tracking-wider uppercase">
              {highestBidder ? `by @${highestBidder}` : 'No bids yet'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <button 
               onClick={() => placeBid(currentBid + 5)}
               disabled={!canBid}
               className="bg-surface-container-highest hover:bg-surface-bright disabled:opacity-50 disabled:hover:bg-surface-container-highest text-on-surface font-headline font-black text-lg py-5 rounded-xl border border-outline-variant/10 transition-all active:scale-95 flex flex-col items-center justify-center leading-none"
             >
               <span>+5</span>
               <span className="text-[10px] font-bold text-on-surface-variant mt-1 uppercase tracking-widest">({currentBid + 5})</span>
             </button>
             <button 
               onClick={() => placeBid(currentBid + 10)}
               disabled={!canBid}
               className="bg-gradient-primary disabled:opacity-50 disabled:grayscale text-on-primary-fixed font-headline font-black text-lg py-5 rounded-xl shadow-[0_10px_30px_rgba(202,253,0,0.2)] hover:shadow-[0_15px_40px_rgba(202,253,0,0.3)] transition-all active:scale-95 flex flex-col items-center justify-center leading-none uppercase tracking-widest"
             >
               <span>+10</span>
               <span className="text-[10px] font-black text-on-primary-fixed/60 mt-1 uppercase tracking-widest">({currentBid + 10})</span>
             </button>
          </div>
        </div>
      </section>

      {/* Right Sidebar: Room */}
      <aside className="hidden xl:flex w-80 flex-col gap-6">
        <div className="flex justify-between items-center">
          <h2 className="font-headline text-sm font-black text-on-surface-variant uppercase tracking-[0.2em]">Room</h2>
          <span className="bg-surface-container-highest px-3 py-1 rounded-full text-[10px] font-black text-on-surface tracking-widest">{users.length} PLAYERS</span>
        </div>
        
        <div className="flex flex-col gap-3">
          {highestBidder && highestBidder !== username && (
             <div className="bg-surface-container-low p-4 rounded-xl border-l-4 border-primary shadow-lg flex items-center justify-between">
               <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full border border-primary/50 text-xs font-black text-primary bg-primary/10 flex items-center justify-center">
                   {highestBidder.substring(0,2).toUpperCase()}
                 </div>
                 <div className="flex flex-col">
                   <span className="text-sm font-bold text-on-surface">@{highestBidder}</span>
                   <span className="text-[10px] text-primary uppercase font-black tracking-widest">Highest Bidder</span>
                 </div>
               </div>
             </div>
          )}

          {currentUser && (
            <div className={`p-4 rounded-xl border flex items-center justify-between ${highestBidder === username ? 'bg-surface-container-low border-l-4 border-primary shadow-lg' : 'bg-surface-container-highest/50 border-outline-variant/10'}`}>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black ${highestBidder === username ? 'bg-primary/20 text-primary border border-primary/50' : 'bg-primary-container/20 text-secondary border border-primary-container/20'}`}>
                  {username.substring(0,2).toUpperCase()}
                </div>
                <div className="flex flex-col">
                  <span className={`text-sm font-bold ${highestBidder === username ? 'text-on-surface' : 'text-secondary'}`}>You</span>
                  {highestBidder === username && <span className="text-[10px] text-primary uppercase font-black tracking-widest">Highest Bidder</span>}
                </div>
              </div>
              <div className="flex items-center gap-1 font-headline text-sm font-black text-on-surface tracking-tight">
                <Coins className="w-4 h-4" />
                {currentUser.coins}
              </div>
            </div>
          )}

          {otherUsers.filter(u => u.username !== highestBidder).map((user) => (
            <div key={user.socketId} className="p-4 rounded-xl flex items-center justify-between hover:bg-surface-container-highest/30 transition-colors border border-transparent">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-outline-variant/20 flex items-center justify-center font-headline text-xs font-black">
                  {user.username.substring(0,2).toUpperCase()}
                </div>
                <span className="text-sm font-bold text-on-surface-variant">@{user.username}</span>
              </div>
              <div className="flex items-center gap-1 font-headline text-xs font-black text-on-surface-variant tracking-tight">
                <Coins className="w-3 h-3" />
                {user.coins}
              </div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
