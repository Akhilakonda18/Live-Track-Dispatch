import { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import type { LocationUpdate } from '@shared/schema';

// Use window.location.host to automatically connect to the same server serving the page
const SOCKET_URL = window.location.protocol + '//' + window.location.host;

export function useSocket(trackingId?: string) {
  const [isConnected, setIsConnected] = useState(false);
  const [lastLocation, setLastLocation] = useState<LocationUpdate | null>(null);
  const [allVehicles, setAllVehicles] = useState<LocationUpdate[]>([]);
  const socketRef = useRef<Socket | null>(null);
  const currentTrackingIdRef = useRef<string | undefined>(trackingId);

  useEffect(() => {
    // Initialize socket connection
    const socket = io(SOCKET_URL, {
      path: '/socket.io',
      transports: ['websocket'],
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('Socket connected:', socket.id);
      setIsConnected(true);
      
      // If a tracking ID was provided, subscribe to it
      if (trackingId) {
        socket.emit('subscribe_to_tracking', trackingId);
      }
    });

    socket.on('disconnect', () => {
      console.log('Socket disconnected');
      setIsConnected(false);
    });

    socket.on('location_update', (data: LocationUpdate) => {
      setLastLocation(data);
    });

    socket.on('all_vehicles', (vehicles: LocationUpdate[]) => {
      setAllVehicles(vehicles);
    });

    return () => {
      if (currentTrackingIdRef.current) {
        socket.emit('unsubscribe_from_tracking', currentTrackingIdRef.current);
      }
      socket.disconnect();
    };
  }, [trackingId]);

  // Handle tracking ID changes
  useEffect(() => {
    if (!socketRef.current || !socketRef.current.connected) return;

    if (trackingId && trackingId !== currentTrackingIdRef.current) {
      // Unsubscribe from old tracking ID
      if (currentTrackingIdRef.current) {
        socketRef.current.emit('unsubscribe_from_tracking', currentTrackingIdRef.current);
      }
      // Subscribe to new tracking ID
      socketRef.current.emit('subscribe_to_tracking', trackingId);
      currentTrackingIdRef.current = trackingId;
    }
  }, [trackingId]);

  const emitLocation = (location: LocationUpdate) => {
    if (socketRef.current && socketRef.current.connected) {
      socketRef.current.emit('update_location', location);
    }
  };

  const getAllVehicles = () => {
    if (socketRef.current && socketRef.current.connected) {
      socketRef.current.emit('get_all_vehicles');
    }
  };

  return { isConnected, lastLocation, allVehicles, emitLocation, getAllVehicles };
}
