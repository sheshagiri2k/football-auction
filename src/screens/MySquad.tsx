/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import PlayerCard from '../components/PlayerCard';
import GlassPanel from '../components/GlassPanel';
import { Coins, Users, TrendingUp, Plus } from 'lucide-react';
import { useSocket } from '../store/SocketContext';

export default function MySquad() {
  const { roomState, username } = useSocket();

  if (!roomState) return null;

  const currentUser = roomState.users.find(u => u.username === username);
  if (!currentUser) return null;

  const squad = currentUser.squad || [];

  const attackers = squad.filter(p => ['ST', 'LW', 'RW'].includes(p.position));
  const goalkeepers = squad.filter(p => p.position === 'GK');
  const midfielders = squad.filter(p => !['ST', 'LW', 'RW', 'GK'].includes(p.position));

  const squadValue = squad.reduce((total, p) => total + (p.purchasePrice || p.base_price), 0);

  return (
    <div className="flex flex-col gap-8 py-4">
      {/* Treasury Header */}
      <section>
        <GlassPanel className="p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex flex-col">
            <h2 className="font-headline text-xs font-black uppercase tracking-[0.3em] text-on-surface-variant mb-2">Treasury</h2>
            <div className="flex items-center gap-4">
              <div className="bg-tertiary/10 p-3 rounded-2xl">
                <Coins className="w-10 h-10 text-tertiary" />
              </div>
              <span className="font-headline text-5xl md:text-6xl font-black text-on-surface tracking-tighter">{currentUser.coins}</span>
            </div>
          </div>

          <div className="flex gap-4 w-full md:w-auto">
            <div className="bg-surface-container-highest rounded-2xl p-6 flex-1 md:w-40 border border-outline-variant/10 flex flex-col items-center justify-center">
              <span className="font-headline text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-1">Squad Size</span>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-on-surface" />
                <span className="font-headline text-2xl font-black text-on-surface">{squad.length}</span>
              </div>
            </div>
            <div className="bg-surface-container-highest rounded-2xl p-6 flex-1 md:w-40 border border-outline-variant/10 flex flex-col items-center justify-center">
              <span className="font-headline text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-1">Est. Value</span>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-tertiary" />
                <span className="font-headline text-2xl font-black text-tertiary">{squadValue}</span>
              </div>
            </div>
          </div>
        </GlassPanel>
      </section>

      {/* Squad Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Attackers / Mids */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <h3 className="font-headline text-xl font-black uppercase tracking-tight text-on-surface">Field Players</h3>
            <div className="h-px flex-1 bg-gradient-to-r from-outline-variant/30 to-transparent" />
            <span className="font-headline text-[10px] font-black text-secondary bg-secondary/10 px-3 py-1 rounded-full uppercase tracking-widest">{attackers.length + midfielders.length} PLAYERS</span>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
            {[...attackers, ...midfielders].map(player => (
              <PlayerCard 
                key={player.id} 
                player={{
                  ...player, 
                  image: player.image || `https://picsum.photos/seed/${player.name.replace(/\s+/g, '')}/400/500`,
                  price: player.purchasePrice?.toString() || '0'
                }} 
                variant="compact" 
              />
            ))}
            
            {squad.length === 0 && (
              <div className="col-span-3 text-center text-on-surface-variant py-8 font-bold italic">
                You haven't purchased any players yet.
              </div>
            )}
            
            <div className="bg-surface-container-highest/20 rounded-xl border border-dashed border-outline-variant/30 flex flex-col items-center justify-center p-6 min-h-[180px] group cursor-pointer hover:bg-surface-container-highest/40 transition-colors">
              <div className="w-10 h-10 rounded-full bg-outline-variant/10 flex items-center justify-center text-outline-variant group-hover:bg-primary-container/20 group-hover:text-primary-container transition-colors">
                <Plus className="w-6 h-6" />
              </div>
              <span className="font-headline text-[10px] font-black uppercase tracking-widest text-outline-variant mt-3">Empty Slot</span>
            </div>
          </div>
        </div>

        {/* Right: Goalkeepers */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <h3 className="font-headline text-xl font-black uppercase tracking-tight text-on-surface">Goalkeepers</h3>
            <div className="h-px flex-1 bg-gradient-to-r from-outline-variant/30 to-transparent" />
            <span className="font-headline text-[10px] font-black text-tertiary bg-tertiary/10 px-3 py-1 rounded-full uppercase tracking-widest">{goalkeepers.length} PLAYERS</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            {goalkeepers.map(player => (
              <PlayerCard 
                key={player.id} 
                player={{
                  ...player, 
                  image: player.image || `https://picsum.photos/seed/${player.name.replace(/\s+/g, '')}/400/500`,
                  price: player.purchasePrice?.toString() || '0'
                }} 
                variant="compact" 
              />
            ))}
            
            {goalkeepers.length === 0 && (
              <div className="bg-surface-container-highest/20 rounded-xl border border-dashed border-outline-variant/30 flex flex-col items-center justify-center p-6 min-h-[180px] group cursor-pointer hover:bg-surface-container-highest/40 transition-colors">
                <div className="w-10 h-10 rounded-full bg-outline-variant/10 flex items-center justify-center text-outline-variant group-hover:bg-primary-container/20 group-hover:text-primary-container transition-colors">
                  <Plus className="w-6 h-6" />
                </div>
                <span className="font-headline text-[10px] font-black uppercase tracking-widest text-outline-variant mt-3">Empty Slot</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
