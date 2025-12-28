import { useState, useEffect } from 'react';
import { useSocket } from '@/hooks/use-socket';
import { useSimulation } from '@/hooks/use-simulation';
import { StatusBadge } from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Navigation, Play, Pause, MapPin, Activity } from 'lucide-react';
import type { LocationUpdate } from '@shared/schema';
import { Link } from 'wouter';

export default function Driver() {
  const trackingId = 'ORDER123'; // Default tracking ID
  const { isConnected, emitLocation } = useSocket(trackingId);
  const [isSimulating, setIsSimulating] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<LocationUpdate | null>(null);
  const [status, setStatus] = useState<'idle' | 'tracking' | 'simulating'>('idle');

  // Handle location updates (either real or simulated)
  const handleLocationUpdate = (loc: LocationUpdate) => {
    setCurrentLocation(loc);
    emitLocation(loc);
  };

  // Hook up simulation logic with tracking ID
  useSimulation(isSimulating, trackingId, handleLocationUpdate);

  // Hook up real geolocation logic
  useEffect(() => {
    let watchId: number;

    if (!isSimulating && status === 'tracking' && 'geolocation' in navigator) {
      watchId = navigator.geolocation.watchPosition(
        (position) => {
          const loc = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          handleLocationUpdate(loc);
        },
        (error) => {
          console.error("Geolocation error:", error);
        },
        { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
      );
    }

    return () => {
      if (watchId) navigator.geolocation.clearWatch(watchId);
    };
  }, [isSimulating, status]);

  const toggleSimulation = () => {
    if (isSimulating) {
      setIsSimulating(false);
      setStatus('idle');
    } else {
      setIsSimulating(true);
      setStatus('simulating');
    }
  };

  const toggleRealTracking = () => {
    if (status === 'tracking') {
      setStatus('idle');
    } else {
      setIsSimulating(false); // Stop simulation if starting real tracking
      setStatus('tracking');
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none" />
      <div className="absolute w-96 h-96 bg-primary/10 rounded-full blur-3xl -top-20 -left-20 pointer-events-none" />
      
      <div className="z-10 w-full max-w-md space-y-6">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
            <Activity className="w-4 h-4" /> View Map
          </Link>
          <StatusBadge connected={isConnected} label={isConnected ? "Server Online" : "Offline"} />
        </div>

        <Card className="glass-panel p-8 flex flex-col items-center text-center space-y-6 border-primary/20">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-2 shadow-[0_0_30px_-5px_rgba(14,165,233,0.3)] border border-primary/20">
            <Navigation className={`w-10 h-10 text-primary transition-all duration-700 ${status !== 'idle' ? 'animate-pulse' : ''}`} />
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl text-white font-display">Driver Portal</h1>
            <p className="text-muted-foreground">
              {status === 'idle' && "Ready to start broadcasting location."}
              {status === 'simulating' && "Simulating route... Broadcasting updates."}
              {status === 'tracking' && "GPS Active. Broadcasting live location."}
            </p>
          </div>

          <div className="space-y-3 w-full text-left bg-black/40 p-4 rounded-lg border border-white/5">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Tracking ID</p>
              <p className="font-mono text-lg text-primary">{trackingId}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Latitude</p>
                <p className="font-mono text-lg text-primary">{currentLocation?.lat.toFixed(6) || "---"}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Longitude</p>
                <p className="font-mono text-lg text-primary">{currentLocation?.lng.toFixed(6) || "---"}</p>
              </div>
            </div>
          </div>

          <div className="w-full space-y-3 pt-4">
            <Button 
              size="lg" 
              className={`w-full text-base font-semibold h-14 ${status === 'tracking' ? 'bg-destructive hover:bg-destructive/90' : 'bg-primary hover:bg-primary/90'}`}
              onClick={toggleRealTracking}
              disabled={isSimulating}
            >
              {status === 'tracking' ? (
                <>Stop GPS Tracking</>
              ) : (
                <><MapPin className="w-5 h-5 mr-2" /> Start GPS Tracking</>
              )}
            </Button>

            <Button 
              variant="outline" 
              size="lg" 
              className="w-full h-14 border-white/10 hover:bg-white/5 hover:text-primary"
              onClick={toggleSimulation}
              disabled={status === 'tracking'}
            >
              {isSimulating ? (
                <><Pause className="w-5 h-5 mr-2" /> Stop Simulation</>
              ) : (
                <><Play className="w-5 h-5 mr-2" /> Simulate Driver</>
              )}
            </Button>
          </div>
        </Card>

        <p className="text-center text-xs text-muted-foreground/50">
          Updates sent every 3 seconds • WebSocket Protocol
        </p>
      </div>
    </div>
  );
}
