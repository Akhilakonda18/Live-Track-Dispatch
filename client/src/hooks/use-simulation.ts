import { useState, useEffect, useRef } from 'react';
import type { LocationUpdate } from '@shared/schema';

// NYC coordinates as base
const BASE_LAT = 40.7128;
const BASE_LNG = -74.0060;

export function useSimulation(isActive: boolean, onUpdate: (loc: LocationUpdate) => void) {
  const [currentStep, setCurrentStep] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isActive) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    // Simulate movement in a circle - very gradual for realistic speed
    intervalRef.current = setInterval(() => {
      setCurrentStep(prev => {
        const nextStep = prev + 1;
        // Realistic delivery van speed: small increments every 3 seconds
        const radius = 0.0001; // ~30 feet radius
        const angle = (nextStep * 0.01) % (2 * Math.PI);
        
        const lat = BASE_LAT + (radius * Math.cos(angle));
        const lng = BASE_LNG + (radius * Math.sin(angle));
        
        onUpdate({ lat, lng });
        return nextStep;
      });
    }, 3000); // 3 seconds interval

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive, onUpdate]);

  return { isSimulating: isActive };
}
