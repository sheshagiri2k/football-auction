/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PlusCircle, LogIn, ArrowRight } from 'lucide-react';
import GlassPanel from '../components/GlassPanel';
import { motion } from 'motion/react';
import { useState } from 'react';
import { useSocket } from '../store/SocketContext';

export default function Lobby() {
  const { createRoom, joinRoom } = useSocket();
  const [username, setUsername] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const [isJoining, setIsJoining] = useState(false);

  const handleCreate = async () => {
    if (!username.trim()) return alert("Enter a username first");
    await createRoom(username);
  };

  const handleJoin = async () => {
    if (!username.trim()) return alert("Enter a username first");
    if (!roomCode.trim()) return alert("Enter a room code");
    await joinRoom(roomCode, username);
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center relative min-h-[calc(100vh-160px)]">
      {/* Background Graphic */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-container/10 rounded-full blur-[120px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md flex flex-col items-center gap-12"
      >
        <div className="text-center">
          <h1 className="font-headline text-6xl md:text-7xl font-black italic tracking-tighter text-on-surface uppercase leading-[0.8]">
            THE <br />
            <span className="text-gradient-primary">DRAFT</span>
          </h1>
          <p className="font-body text-on-surface-variant font-bold tracking-widest uppercase text-xs mt-6">
            Enter the Arena. Build your legacy.
          </p>
        </div>

        <GlassPanel className="w-full p-8 flex flex-col gap-6">
          <input 
            type="text" 
            placeholder="YOUR USERNAME"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full bg-surface-container-lowest text-on-surface font-headline font-black text-center text-lg py-4 px-6 rounded-xl border border-outline-variant/10 focus:ring-2 focus:ring-secondary/20 focus:outline-none placeholder:text-outline/40 tracking-[0.2em]"
          />
          
          <div className="flex flex-col gap-3">
            <button 
              onClick={handleCreate}
              className="w-full bg-gradient-primary hover:scale-[1.02] transition-all text-on-primary-fixed font-headline font-black text-lg py-4 rounded-full flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(202,253,0,0.2)] active:scale-95"
            >
              <PlusCircle className="w-6 h-6 fill-current" />
              CREATE ROOM
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="h-[1px] flex-grow bg-gradient-to-r from-transparent to-outline-variant/30" />
            <span className="font-headline text-xs text-on-surface-variant/50 font-bold tracking-widest">OR</span>
            <div className="h-[1px] flex-grow bg-gradient-to-l from-transparent to-outline-variant/30" />
          </div>

          <div className="flex flex-col gap-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-on-surface-variant">
                <LogIn className="w-5 h-5" />
              </div>
              <input 
                type="text" 
                placeholder="ROOM CODE"
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                className="w-full bg-surface-container-lowest text-on-surface font-headline font-black text-center text-lg py-4 pl-12 pr-6 rounded-xl border border-outline-variant/10 focus:ring-2 focus:ring-secondary/20 focus:outline-none placeholder:text-outline/40 tracking-[0.2em] uppercase"
              />
            </div>
            <button 
              onClick={handleJoin}
              className="w-full bg-surface-container-highest hover:bg-surface-bright text-secondary font-headline font-bold text-lg py-4 rounded-full flex items-center justify-center gap-3 border border-outline-variant/10 transition-all active:scale-95"
            >
              JOIN ROOM
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </GlassPanel>
      </motion.div>
    </div>
  );
}
