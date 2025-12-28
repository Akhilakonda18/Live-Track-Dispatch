import { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import type { LocationUpdate } from '@shared/schema';

// Use window.location.host to automatically connect to the same server serving the page
const SOCKET_URL = window.location.protocol + '//' + window.location.host;

export function useSocket() {
  const [isConnected, setIsConnected] = useState(false);
  const [lastLocation, setLastLocation] = useState<LocationUpdate | null>(null);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    // Initialize socket connection
    const socket = io(SOCKET_URL, {
      path: '/socket.io', // Ensure this matches backend config if specific path used
      transports: ['websocket'], // Prefer websocket for performance
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('Socket connected:', socket.id);
      setIsConnected(true);
    });

    socket.on('disconnect', () => {
      console.log('Socket disconnected');
      setIsConnected(false);
    });

    socket.on('location_update', (data: LocationUpdate) => {
      setLastLocation(data);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const emitLocation = (location: LocationUpdate) => {
    if (socketRef.current && socketRef.current.connected) {
      socketRef.current.emit('update_location', location);
    }
  };

  return { isConnected, lastLocation, emitLocation };
}
