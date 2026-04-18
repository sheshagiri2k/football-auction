/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReactNode } from 'react';
import { Home, Gavel, Users, BarChart3, Bell, Settings } from 'lucide-react';
import { Screen } from '../types';
import { useSocket } from '../store/SocketContext';

interface LayoutProps {
  children: ReactNode;
  currentScreen: Screen;
  onScreenChange: (screen: Screen) => void;
}

export default function Layout({ children, currentScreen, onScreenChange }: LayoutProps) {
  const { roomState, username } = useSocket();

  const isLobby = !roomState;

  const navItems = [
    { id: 'waiting' as Screen, label: 'Lobby', icon: Home },
    { id: 'live-bid' as Screen, label: 'Live Bid', icon: Gavel },
    { id: 'my-squad' as Screen, label: 'My Squad', icon: Users },
    { id: 'rankings' as Screen, label: 'Rankings', icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-background text-on-surface flex flex-col md:flex-row">
      {/* Top Bar for Mobile/Tablet */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0d0e10]/80 backdrop-blur-xl border-b border-outline-variant/10 px-6 py-4 flex justify-between items-center md:hidden">
        <h1 className="text-xl font-black italic text-primary-container tracking-tighter uppercase font-headline">
          KINETIC STADIUM
        </h1>
        <div className="flex items-center gap-4">
          <Bell className="w-5 h-5 text-on-surface-variant cursor-pointer" />
          <Settings className="w-5 h-5 text-on-surface-variant cursor-pointer" />
          {!isLobby && (
            <div className="w-8 h-8 rounded-full bg-primary-container/20 border border-primary-container/30 flex items-center justify-center font-black text-primary">
              {username?.substring(0,2).toUpperCase()}
            </div>
          )}
        </div>
      </header>

      {/* Sidebar for Desktop */}
      <nav className="hidden md:flex fixed left-0 top-0 bottom-0 w-64 bg-surface-container-low flex-col py-8 z-50 border-r border-outline-variant/10">
        <div className="px-8 mb-12">
          <h1 className="text-2xl font-black italic text-primary-container tracking-tighter uppercase font-headline leading-none">
            KINETIC <br /> STADIUM
          </h1>
        </div>
        
        <div className="flex flex-col gap-2 px-4 flex-grow">
          {!isLobby && navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onScreenChange(item.id)}
                className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 group ${
                  isActive 
                    ? 'bg-primary-container/10 text-primary-container' 
                    : 'text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'fill-current' : ''}`} />
                <span className="font-headline uppercase text-sm tracking-wider font-bold">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {!isLobby && (
          <div className="px-8 flex items-center gap-4 border-t border-outline-variant/10 pt-8">
            <div className="w-10 h-10 rounded-full bg-primary-container/20 border border-primary-container/30 flex items-center justify-center font-black text-primary">
              {username?.substring(0,2).toUpperCase()}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold">{username}</span>
              <span className="text-xs text-on-surface-variant flex items-center gap-1">
                 Coins: <span className="text-primary font-bold">{roomState?.users.find(u => u.username === username)?.coins || 0}</span>
              </span>
            </div>
            <Settings className="w-5 h-5 text-on-surface-variant ml-auto cursor-pointer hover:text-on-surface transition-colors" />
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className={`flex-1 md:ml-64 pt-20 pb-24 md:pt-8 md:pb-8 flex flex-col min-h-screen ${isLobby ? '!ml-0' : ''}`}>
        <div className="flex-1 px-4 md:px-8 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>

      {/* Bottom Bar for Mobile */}
      {!isLobby && (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface-container-low/95 backdrop-blur-2xl z-50 border-t border-outline-variant/10 px-4 py-3 pb-safe flex justify-around">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onScreenChange(item.id)}
                className={`flex flex-col items-center gap-1 transition-all duration-200 ${
                  isActive ? 'text-primary-container' : 'text-on-surface-variant'
                }`}
              >
                <div className={`p-1 rounded-xl transition-colors ${isActive ? 'bg-primary-container/10' : ''}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-headline font-bold uppercase tracking-wider">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}
