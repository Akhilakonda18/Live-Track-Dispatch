import { useState, useEffect, useRef } from 'react';
import type { LocationUpdate } from '@shared/schema';

// Predefined delivery routes for multiple drivers
const DELIVERY_ROUTES: Record<string, LocationUpdate[]> = {
  ORDER123: [
    { trackingId: 'ORDER123', lat: 40.7577, lng: -73.9855, driverName: 'John Smith' },
    { trackingId: 'ORDER123', lat: 40.7580, lng: -73.9848, driverName: 'John Smith' },
    { trackingId: 'ORDER123', lat: 40.7583, lng: -73.9840, driverName: 'John Smith' },
    { trackingId: 'ORDER123', lat: 40.7585, lng: -73.9832, driverName: 'John Smith' },
    { trackingId: 'ORDER123', lat: 40.7587, lng: -73.9825, driverName: 'John Smith' },
    { trackingId: 'ORDER123', lat: 40.7590, lng: -73.9820, driverName: 'John Smith' },
    { trackingId: 'ORDER123', lat: 40.7593, lng: -73.9828, driverName: 'John Smith' },
    { trackingId: 'ORDER123', lat: 40.7595, lng: -73.9835, driverName: 'John Smith' },
    { trackingId: 'ORDER123', lat: 40.7593, lng: -73.9843, driverName: 'John Smith' },
    { trackingId: 'ORDER123', lat: 40.7590, lng: -73.9850, driverName: 'John Smith' },
    { trackingId: 'ORDER123', lat: 40.7588, lng: -73.9855, driverName: 'John Smith' },
    { trackingId: 'ORDER123', lat: 40.7580, lng: -73.9860, driverName: 'John Smith' },
  ],
};

export function useSimulation(isActive: boolean, trackingId: string, onUpdate: (loc: LocationUpdate) => void) {
  const [currentWaypoint, setCurrentWaypoint] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const route = DELIVERY_ROUTES[trackingId] || [];

  useEffect(() => {
    if (!isActive || route.length === 0) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    // Move through delivery route waypoints every 3 seconds
    intervalRef.current = setInterval(() => {
      setCurrentWaypoint(prev => {
        const nextWaypoint = (prev + 1) % route.length;
        onUpdate(route[nextWaypoint]);
        return nextWaypoint;
      });
    }, 3000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive, onUpdate, route]);

  return { isSimulating: isActive };
}
