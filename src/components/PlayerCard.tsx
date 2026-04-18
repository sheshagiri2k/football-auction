/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Player } from '../types';
import { motion } from 'motion/react';
import React from 'react';

interface PlayerCardProps {
  player: Player;
  variant?: 'compact' | 'full';
  className?: string;
}

const PlayerCard: React.FC<PlayerCardProps> = ({ player, variant = 'full', className = '' }) => {
  if (variant === 'compact') {
    return (
      <div className={`bg-surface-container-highest rounded-lg overflow-hidden relative group border border-outline-variant/10 hover:border-primary/30 transition-all duration-300 ${className}`}>
        <div className="absolute top-2 left-2 z-10">
          <span className="font-headline text-xl font-black text-primary drop-shadow-md">{player.rating}</span>
        </div>
        <div className="absolute top-2 right-2 z-10 bg-surface-container-lowest/80 px-2 py-0.5 rounded text-[10px] font-headline font-bold text-on-surface uppercase tracking-wider">
          {player.position}
        </div>
        <div className="h-32 bg-gradient-to-b from-surface-bright to-surface-container-highest relative overflow-hidden">
          <img 
            src={player.image} 
            alt={player.name} 
            className="w-full h-full object-cover object-top opacity-80 group-hover:scale-105 transition-transform duration-500 mix-blend-luminosity"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container-highest to-transparent" />
        </div>
        <div className="p-3">
          <h4 className="font-body text-sm font-bold text-on-surface truncate">{player.name}</h4>
          <div className="flex justify-between items-center mt-2">
            <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-wider">Bought</span>
            <span className="font-headline text-xs font-bold text-tertiary">{player.price}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full max-w-sm aspect-[2/3] bg-surface-container-highest rounded-2xl p-1 overflow-visible shadow-[0_40px_80px_rgba(0,0,0,0.6)] border border-outline-variant/20 before:absolute before:inset-0 before:bg-gradient-to-tr before:from-surface-bright/20 before:to-transparent before:rounded-2xl ${className}`}>
      <div className="absolute inset-1 bg-surface-container-low/80 backdrop-blur-md rounded-[14px] border-t border-l border-primary/20 overflow-hidden flex flex-col">
        {/* Rating Corner */}
        <div className="absolute top-6 left-6 flex flex-col items-center z-30">
          <span className="font-headline text-5xl font-black text-on-surface leading-none drop-shadow-lg">{player.rating}</span>
          <span className="font-headline text-sm text-primary-container uppercase tracking-[0.2em] font-black mt-1">{player.position}</span>
          <div className="w-8 h-px bg-on-surface/30 my-4" />
          {player.nation && <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">{player.nation}</span>}
          {player.club && <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{player.club}</span>}
        </div>

        {/* Player Image */}
        <div className="relative flex-1 bg-gradient-to-b from-transparent to-surface-container-lowest/40">
          <motion.img 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            src={player.image} 
            alt={player.name} 
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[110%] max-w-none h-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)] z-10"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Info/Stats */}
        <div className="p-6 bg-surface-container-lowest/90 backdrop-blur-xl relative z-20 border-t border-outline-variant/10">
          <h3 className="font-headline text-3xl font-black text-center text-on-surface mb-6 tracking-tight uppercase leading-none italic italic">
            {player.name}
          </h3>
          {player.stats && (
            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
              {Object.entries(player.stats).map(([key, val]) => (
                <div key={key} className="flex justify-between items-center border-b border-outline-variant/20 pb-1">
                  <span className="text-[10px] font-black text-on-surface-variant tracking-wider uppercase">{key}</span>
                  <span className="font-headline font-bold text-on-surface">{val}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
