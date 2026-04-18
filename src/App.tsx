/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Layout from './components/Layout';
import Lobby from './screens/Lobby';
import WaitingRoom from './screens/WaitingRoom';
import LiveBid from './screens/LiveBid';
import MySquad from './screens/MySquad';
import Rankings from './screens/Rankings';
import { Screen } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { useSocket } from './store/SocketContext';

export default function App() {
  const { roomState, isConnected } = useSocket();
  const [navScreen, setNavScreen] = useState<Screen | null>(null);

  // Determine current screen based on room state, but allow nav to override if in a room
  let currentScreen: Screen = 'lobby';

  if (roomState) {
    if (!roomState.auction || roomState.auction.status === 'waiting') {
      currentScreen = 'waiting';
    } else if (roomState.auction.status === 'bidding') {
      currentScreen = 'live-bid';
    } else if (roomState.auction.status === 'ended') {
      currentScreen = 'rankings';
    }
    
    // User clicked navigation (like My Squad)
    if (navScreen && navScreen !== 'lobby') {
      currentScreen = navScreen;
    }
  }

  const handleScreenChange = (screen: Screen) => {
    // Only allow manual navigation if we're in a room
    if (roomState && screen !== 'lobby') {
      setNavScreen(screen);
    } else if (screen === 'lobby') {
      // Return to main game flow
      setNavScreen(null);
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'lobby':
        return <Lobby />;
      case 'waiting':
        return <WaitingRoom />;
      case 'live-bid':
        return <LiveBid />;
      case 'my-squad':
        return <MySquad />;
      case 'rankings':
        return <Rankings />;
      default:
        return <Lobby />;
    }
  };

  if (!isConnected) {
    return <div className="min-h-screen bg-background flex flex-col items-center justify-center text-on-surface">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
      <p>Connecting to backend server...</p>
    </div>;
  }

  return (
    <Layout currentScreen={currentScreen} onScreenChange={handleScreenChange}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="w-full"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}
