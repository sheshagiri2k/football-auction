import { Users, Play, Copy, LogOut } from 'lucide-react';
import GlassPanel from '../components/GlassPanel';
import { useSocket } from '../store/SocketContext';
import { motion } from 'motion/react';

export default function WaitingRoom() {
  const { roomState, username, startAuction, leaveRoom } = useSocket();

  if (!roomState) return null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(roomState.code);
    alert('Room code copied to clipboard!');
  };

  const isHostLocal = roomState.users.find(u => u.username === username)?.isHost;

  return (
    <div className="flex-1 flex flex-col items-center justify-center relative min-h-[calc(100vh-160px)] py-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-3xl flex flex-col gap-8"
      >
        <header className="text-center">
          <h1 className="font-headline text-5xl md:text-6xl font-black uppercase tracking-tighter text-on-surface italic leading-none">
            Room: <span className="text-gradient-primary">{roomState.code}</span>
          </h1>
          <p className="font-body text-xl text-on-surface-variant font-medium mt-4">
            Waiting for players to join...
          </p>
          <div className="flex justify-center gap-4 mt-6">
            <button 
              onClick={handleCopyCode}
              className="flex items-center gap-2 bg-surface-container-high hover:bg-surface-bright text-on-surface py-2 px-4 rounded-full text-sm font-bold tracking-widest uppercase transition-all"
            >
              <Copy className="w-4 h-4" /> Copy Code
            </button>
            <button 
              onClick={leaveRoom}
              className="flex items-center gap-2 bg-red-900/40 hover:bg-red-800/60 text-red-100 py-2 px-4 rounded-full text-sm font-bold tracking-widest uppercase transition-all"
            >
              <LogOut className="w-4 h-4" /> Leave
            </button>
          </div>
        </header>

        <GlassPanel className="p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-headline text-xl font-black uppercase tracking-widest">
              Players ({roomState.users.length})
            </h2>
            <Users className="w-6 h-6 text-on-surface-variant" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {roomState.users.map((user) => (
              <div 
                key={user.socketId}
                className="flex items-center justify-between p-4 rounded-xl bg-surface-container-low border border-outline-variant/20"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-container/20 flex items-center justify-center font-headline font-black text-primary border border-primary-container/30">
                    {user.username.substring(0, 2).toUpperCase()}
                  </div>
                  <span className="font-bold text-on-surface">{user.username} {user.username === username ? '(You)' : ''}</span>
                </div>
                {user.isHost && (
                  <span className="bg-tertiary/20 text-tertiary text-[10px] font-black tracking-widest uppercase px-3 py-1 rounded-full">
                    Host
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            {isHostLocal ? (
              <button 
                onClick={startAuction}
                className="bg-gradient-primary hover:scale-[1.02] transition-all text-on-primary-fixed font-headline font-black text-lg py-4 px-12 rounded-full flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(202,253,0,0.2)] active:scale-95"
              >
                <Play className="w-6 h-6 fill-current" />
                START AUCTION
              </button>
            ) : (
              <p className="text-on-surface-variant font-bold text-sm tracking-widest uppercase text-center bg-surface-container-high py-4 px-8 rounded-xl">
                Waiting for the host to start the auction...
              </p>
            )}
          </div>
        </GlassPanel>
      </motion.div>
    </div>
  );
}
