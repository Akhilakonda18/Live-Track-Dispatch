import { useState, useEffect, useRef } from 'react';
import type { LocationUpdate } from '@shared/schema';

// Predefined delivery route waypoints following actual roads in NYC
// Starting from Times Square area, moving at realistic 40 km/h pace
const DELIVERY_ROUTE: LocationUpdate[] = [
  { lat: 40.7577, lng: -73.9855 }, // Times Square (starting point)
  { lat: 40.7580, lng: -73.9848 }, // 42nd St heading East
  { lat: 40.7583, lng: -73.9840 }, // Broadway intersection
  { lat: 40.7585, lng: -73.9832 }, // 43rd St
  { lat: 40.7587, lng: -73.9825 }, // Near Bryant Park
  { lat: 40.7590, lng: -73.9820 }, // 5th Avenue area
  { lat: 40.7593, lng: -73.9828 }, // Midtown streets
  { lat: 40.7595, lng: -73.9835 }, // Moving South
  { lat: 40.7593, lng: -73.9843 }, // 41st St
  { lat: 40.7590, lng: -73.9850 }, // Back to Times Square area
  { lat: 40.7588, lng: -73.9855 }, // Final approach
  { lat: 40.7580, lng: -73.9860 }, // Return position
];

export function useSimulation(isActive: boolean, onUpdate: (loc: LocationUpdate) => void) {
  const [currentWaypoint, setCurrentWaypoint] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isActive) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    // Move through delivery route waypoints every 3 seconds (realistic 40 km/h speed)
    intervalRef.current = setInterval(() => {
      setCurrentWaypoint(prev => {
        const nextWaypoint = (prev + 1) % DELIVERY_ROUTE.length;
        onUpdate(DELIVERY_ROUTE[nextWaypoint]);
        return nextWaypoint;
      });
    }, 3000); // 3 seconds interval for realistic speed

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive, onUpdate]);

  return { isSimulating: isActive };
}
