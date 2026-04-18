/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import GlassPanel from '../components/GlassPanel';
import { motion } from 'motion/react';
import { useSocket } from '../store/SocketContext';

export default function Rankings() {
  const { roomState } = useSocket();

  if (!roomState) return null;

  const sortedUsers = [...roomState.users].sort((a, b) => {
    const aValue = a.squad.reduce((total, p) => total + (p.purchasePrice || p.base_price), 0);
    const bValue = b.squad.reduce((total, p) => total + (p.purchasePrice || p.base_price), 0);
    return bValue - aValue;
  });

  const champion = sortedUsers[0];
  const otherManagers = sortedUsers.slice(1);

  if (!champion) return null;

  const getTopPlayers = (squad: any[]) => {
    return [...squad].sort((a, b) => (b.purchasePrice || 0) - (a.purchasePrice || 0)).slice(0, 3);
  };

  const championTopPlayers = getTopPlayers(champion.squad);

  return (
    <div className="py-8 flex flex-col gap-12">
      <header className="text-center md:text-left">
        <h1 className="font-headline text-6xl md:text-8xl font-black uppercase tracking-tighter text-on-surface italic">Final <br />Whistle</h1>
        <p className="font-body text-xl text-on-surface-variant max-w-2xl mt-4 font-medium">
          The auction is over. Squads are locked. Here is how the managers stack up.
        </p>
      </header>

      {/* Champion Section */}
      <section className="relative">
        {/* Glow glow glow */}
        <div className="absolute inset-0 bg-primary/20 blur-[120px] rounded-full pointer-events-none -z-10" />
        
        <GlassPanel className="p-1 pb-1">
          <div className="bg-surface-container-high rounded-[10px] p-8 md:p-12 flex flex-col md:flex-row items-center gap-12">
            <div className="relative flex-shrink-0">
              <span className="font-headline text-[180px] md:text-[240px] font-black text-transparent bg-clip-text bg-gradient-to-b from-primary to-primary-container/40 leading-none tracking-tighter drop-shadow-[0_20px_50px_rgba(202,253,0,0.5)]">
                1
              </span>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-surface-container-lowest px-6 py-2 rounded-full border border-primary-container/30 shadow-2xl">
                <span className="font-headline text-sm font-black uppercase tracking-[0.2em] text-primary-container">Champion</span>
              </div>
            </div>

            <div className="flex-grow flex flex-col items-center md:items-start w-full">
              <h2 className="font-headline text-4xl md:text-5xl font-black text-on-surface tracking-tight mb-2 uppercase leading-none italic">{champion.username}</h2>
              <p className="font-headline text-lg font-bold text-on-surface-variant tracking-widest mb-8 uppercase italic opacity-70">"The Mastermind"</p>
              
              <div className="flex items-center gap-6 mb-8 w-full justify-center md:justify-start">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Squad Value:</span>
                  <span className="font-headline text-3xl font-black text-primary tracking-tight">
                    {champion.squad.reduce((t, p) => t + (p.purchasePrice || p.base_price), 0)}
                  </span>
                </div>
                <div className="w-px h-8 bg-outline-variant/30" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Leftover Coins:</span>
                  <span className="font-headline text-3xl font-black text-secondary tracking-tight">
                    {champion.coins}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
                {championTopPlayers.length === 0 && (
                  <div className="col-span-3 text-center text-on-surface-variant py-4 italic">No players bought</div>
                )}
                {championTopPlayers.map((player) => (
                  <div key={player.id} className="bg-surface-container-lowest/50 rounded-xl p-4 flex flex-col items-center border border-outline-variant/10">
                    <img 
                      src={player.image || `https://picsum.photos/seed/${player.name.replace(/\s+/g, '')}/100/100`} 
                      className="w-16 h-16 rounded-full object-cover border-2 border-primary-container/30 mb-3 shadow-lg"
                      alt={player.name}
                      referrerPolicy="no-referrer"
                    />
                    <span className="font-headline text-xs font-black uppercase tracking-wider text-on-surface text-center leading-tight">{player.name}</span>
                    <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-[0.2em] mt-1">{player.position}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </GlassPanel>
      </section>

      {/* Leaderboard */}
      <section className="flex flex-col gap-4">
        {otherManagers.map((manager, index) => (
          <motion.div 
            key={manager.socketId}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group flex flex-col sm:flex-row items-center justify-between bg-surface-container-low hover:bg-surface-container-highest transition-all duration-300 p-6 rounded-2xl border border-outline-variant/10 hover:border-outline-variant/30 cursor-default gap-4 sm:gap-0"
          >
            <div className="flex items-center gap-6 w-full sm:w-auto">
              <span className="font-headline text-3xl font-black text-outline/40 group-hover:text-on-surface-variant transition-colors w-8 text-center">{index + 2}</span>
              <div className="w-14 h-14 rounded-full bg-primary-container/10 border border-outline-variant/20 shadow-md flex items-center justify-center font-black text-lg text-primary">
                {manager.username.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <h3 className="font-headline text-xl font-black text-on-surface tracking-tight uppercase leading-none">{manager.username}</h3>
                <p className="font-body text-xs text-on-surface-variant mt-1 font-bold">
                  Top: {getTopPlayers(manager.squad).map(p => p.name).join(', ') || 'None'}
                </p>
              </div>
            </div>
            <div className="flex flex-col items-end w-full sm:w-auto">
              <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">Squad Value</span>
              <div className="font-headline text-2xl font-black text-on-surface tracking-tight italic">
                {manager.squad.reduce((t, p) => t + (p.purchasePrice || p.base_price), 0)}
              </div>
            </div>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
