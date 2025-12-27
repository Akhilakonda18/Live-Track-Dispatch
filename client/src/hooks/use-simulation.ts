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

    // Simulate movement in a circle - visible movement every 2 seconds
    intervalRef.current = setInterval(() => {
      setCurrentStep(prev => {
        const nextStep = prev + 1;
        // Visible movement: larger radius to see changes clearly
        const radius = 0.005; // Visible movement radius
        const angle = (nextStep * 0.15) % (2 * Math.PI);
        
        const lat = BASE_LAT + (radius * Math.cos(angle));
        const lng = BASE_LNG + (radius * Math.sin(angle));
        
        onUpdate({ lat, lng });
        return nextStep;
      });
    }, 2000); // 2 seconds interval

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive, onUpdate]);

  return { isSimulating: isActive };
}
