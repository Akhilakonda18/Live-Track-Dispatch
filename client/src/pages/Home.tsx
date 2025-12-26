import { useSocket } from '@/hooks/use-socket';
import { StatusBadge } from '@/components/StatusBadge';
import { MapMarker } from '@/components/MapMarker';
import { MapContainer, TileLayer, ZoomControl } from 'react-leaflet';
import { Truck, Navigation, Search } from 'lucide-react';
import { Link } from 'wouter';
import { useState } from 'react';

// Default center (NYC)
const DEFAULT_CENTER = { lat: 40.7128, lng: -74.0060 };

export default function Home() {
  const { isConnected, lastLocation } = useSocket();
  const [mapReady, setMapReady] = useState(false);

  // CartoDB Dark Matter tiles for that sleek, dark look
  const TILE_URL = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
  const ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      
      {/* Header Overlay */}
      <div className="absolute top-0 left-0 w-full z-[1000] p-4 pointer-events-none">
        <div className="container mx-auto flex justify-between items-start">
          <div className="glass-panel p-4 rounded-2xl pointer-events-auto flex items-center gap-4">
            <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center text-primary">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-none mb-1">Fleet Command</h1>
              <p className="text-xs text-muted-foreground">Real-time Logistics Tracker</p>
            </div>
          </div>

          <div className="flex flex-col items-end gap-2 pointer-events-auto">
            <Link href="/driver">
              <button className="bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 px-4 py-2 rounded-xl text-sm font-medium transition-colors backdrop-blur-md flex items-center gap-2">
                <Navigation className="w-4 h-4" /> Driver Mode
              </button>
            </Link>
            <StatusBadge connected={isConnected} />
          </div>
        </div>
      </div>

      {/* Stats Overlay */}
      {lastLocation && (
        <div className="absolute bottom-8 left-4 z-[1000] pointer-events-auto max-w-sm w-full">
          <div className="glass-panel p-5 rounded-2xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Active Vehicle</span>
              <span className="text-emerald-500 text-xs font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> LIVE
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-black/20 p-3 rounded-lg border border-white/5">
                <p className="text-[10px] text-muted-foreground mb-1">LATITUDE</p>
                <p className="font-mono text-sm">{lastLocation.lat.toFixed(6)}</p>
              </div>
              <div className="bg-black/20 p-3 rounded-lg border border-white/5">
                <p className="text-[10px] text-muted-foreground mb-1">LONGITUDE</p>
                <p className="font-mono text-sm">{lastLocation.lng.toFixed(6)}</p>
              </div>
            </div>
            
            <div className="text-xs text-muted-foreground/60 pt-2 border-t border-white/5">
              Unit ID: #LOG-8842 • Last update: Just now
            </div>
          </div>
        </div>
      )}

      {/* Loading / Empty State */}
      {!lastLocation && (
        <div className="absolute inset-0 z-[900] flex items-center justify-center pointer-events-none">
          <div className="glass-panel p-8 rounded-2xl text-center max-w-md mx-4 animate-in fade-in zoom-in duration-500 pointer-events-auto">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-bold mb-2">Searching for Signal...</h2>
            <p className="text-muted-foreground mb-6">
              Waiting for driver to come online. Open the Driver page in a new tab/window to simulate a vehicle.
            </p>
            <Link href="/driver">
              <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-primary/25">
                Open Driver Console
              </button>
            </Link>
          </div>
        </div>
      )}

      {/* The Map */}
      <MapContainer 
        center={[DEFAULT_CENTER.lat, DEFAULT_CENTER.lng]} 
        zoom={13} 
        scrollWheelZoom={true}
        zoomControl={false}
        className="w-full h-full z-0"
        whenReady={() => setMapReady(true)}
      >
        <TileLayer
          attribution={ATTRIBUTION}
          url={TILE_URL}
        />
        <ZoomControl position="bottomright" />
        
        {lastLocation && (
          <MapMarker lat={lastLocation.lat} lng={lastLocation.lng} />
        )}
      </MapContainer>
    </div>
  );
}
