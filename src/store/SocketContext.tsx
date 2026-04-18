import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { io, Socket } from 'socket.io-client';
import { RoomState, Screen } from '../types';

interface SocketContextType {
  socket: Socket | null;
  username: string;
  setUsername: (name: string) => void;
  roomState: RoomState | null;
  isConnected: boolean;
  createRoom: (username: string) => Promise<boolean>;
  joinRoom: (roomCode: string, username: string) => Promise<boolean>;
  startAuction: () => void;
  placeBid: (amount: number) => void;
  leaveRoom: () => void;
}

const SocketContext = createContext<SocketContextType | undefined>(undefined);

const SOCKET_URL = 'http://localhost:3000'; // Define backend URL

export const SocketProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [username, setUsername] = useState<string>('');
  const [roomState, setRoomState] = useState<RoomState | null>(null);

  useEffect(() => {
    const newSocket = io(SOCKET_URL);
    setSocket(newSocket);

    newSocket.on('connect', () => setIsConnected(true));
    newSocket.on('disconnect', () => {
      setIsConnected(false);
      setRoomState(null);
    });

    newSocket.on('room_updated', (data: RoomState) => {
      setRoomState(data);
    });

    newSocket.on('auction_ended', (data) => {
      // In a more complex app, we might handle results separately.
      // For now, we rely on room_updated to change the status to 'ended'.
    });

    return () => {
      newSocket.close();
    };
  }, []);

  const createRoom = (name: string): Promise<boolean> => {
    return new Promise((resolve) => {
      if (!socket) return resolve(false);
      setUsername(name);
      socket.emit('create_room', { username: name }, (response: any) => {
        if (response.success) {
          setRoomState(response.room);
          resolve(true);
        } else {
          resolve(false);
        }
      });
    });
  };

  const joinRoom = (roomCode: string, name: string): Promise<boolean> => {
    return new Promise((resolve) => {
      if (!socket) return resolve(false);
      setUsername(name);
      socket.emit('join_room', { roomCode, username: name }, (response: any) => {
        if (response.success) {
          setRoomState(response.room);
          resolve(true);
        } else {
          alert('Failed to join: ' + response.error);
          resolve(false);
        }
      });
    });
  };

  const startAuction = () => {
    if (!socket || !roomState) return;
    socket.emit('start_auction', { roomCode: roomState.code });
  };

  const placeBid = (amount: number) => {
    if (!socket || !roomState) return;
    socket.emit('place_bid', { roomCode: roomState.code, bidAmount: amount }, (response: any) => {
      if (!response.success && response.error) {
        alert(response.error);
      }
    });
  };

  const leaveRoom = () => {
    if (socket) {
      socket.disconnect(); // This forces disconnect and reconnects for a clean state
      socket.connect();
    }
    setRoomState(null);
    setUsername('');
  };

  return (
    <SocketContext.Provider
      value={{
        socket,
        username,
        setUsername,
        roomState,
        isConnected,
        createRoom,
        joinRoom,
        startAuction,
        placeBid,
        leaveRoom
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = (): SocketContextType => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};
