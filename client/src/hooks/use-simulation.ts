import { useState, useEffect, useRef } from 'react';
import type { LocationUpdate } from '@shared/schema';

// Predefined delivery route waypoints simulating roads in NYC
// These coordinates form a realistic delivery route pattern
const DELIVERY_ROUTE: LocationUpdate[] = [
  { lat: 40.7128, lng: -74.0060 }, // Start: Times Square
  { lat: 40.7150, lng: -74.0070 }, // Broadway
  { lat: 40.7170, lng: -74.0080 }, // 45th St
  { lat: 40.7190, lng: -74.0075 }, // 48th St
  { lat: 40.7200, lng: -74.0050 }, // 50th St
  { lat: 40.7210, lng: -74.0020 }, // Lexington Ave
  { lat: 40.7200, lng: -74.0000 }, // Grand Central
  { lat: 40.7180, lng: -73.9980 }, // Park Ave
  { lat: 40.7160, lng: -74.0010 }, // Back towards Times Square
  { lat: 40.7140, lng: -74.0040 }, // 42nd St
  { lat: 40.7120, lng: -74.0060 }, // Port Authority
  { lat: 40.7100, lng: -74.0070 }, // 40th St
  { lat: 40.7090, lng: -74.0060 }, // 39th St
  { lat: 40.7100, lng: -74.0030 }, // Back East
  { lat: 40.7128, lng: -74.0060 }, // Return to start
];

export function useSimulation(isActive: boolean, onUpdate: (loc: LocationUpdate) => void) {
  const [currentWaypoint, setCurrentWaypoint] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isActive) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    // Move through predefined delivery route waypoints every 2 seconds
    intervalRef.current = setInterval(() => {
      setCurrentWaypoint(prev => {
        const nextWaypoint = (prev + 1) % DELIVERY_ROUTE.length;
        onUpdate(DELIVERY_ROUTE[nextWaypoint]);
        return nextWaypoint;
      });
    }, 2000); // 2 seconds interval

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive, onUpdate]);

  return { isSimulating: isActive };
}
