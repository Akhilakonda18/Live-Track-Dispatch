import { useSocket } from '@/hooks/use-socket';
import { StatusBadge } from '@/components/StatusBadge';
import { MapMarker } from '@/components/MapMarker';
import { MapContainer, TileLayer, ZoomControl } from 'react-leaflet';
import { Truck, Navigation, Search, X } from 'lucide-react';
import { Link } from 'wouter';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

// Default center (NYC)
const DEFAULT_CENTER = { lat: 40.7128, lng: -74.0060 };

export default function Home() {
  const [searchTrackingId, setSearchTrackingId] = useState<string | undefined>();
  const { isConnected, lastLocation, getAllVehicles } = useSocket(searchTrackingId);
  const [mapReady, setMapReady] = useState(false);
  const [searchInput, setSearchInput] = useState('');

  // CartoDB Dark Matter tiles for that sleek, dark look
  const TILE_URL = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
  const ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setSearchTrackingId(searchInput.toUpperCase());
    }
  };

  const clearSearch = () => {
    setSearchTrackingId(undefined);
    setSearchInput('');
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Top-left: Search Bar */}
      <div className="absolute top-4 left-4 z-[1000] pointer-events-auto">
        <form onSubmit={handleSearch} className="flex gap-2">
          <Input
            type="text"
            placeholder="Enter Tracking ID (e.g., ORDER123)"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-64 bg-black/60 border-primary/30 text-white placeholder:text-muted-foreground"
            data-testid="input-tracking-id"
          />
          <Button
            type="submit"
            size="icon"
            className="bg-primary/80 hover:bg-primary"
            data-testid="button-search-tracking"
          >
            <Search className="w-4 h-4" />
          </Button>
          {searchTrackingId && (
            <Button
              type="button"
              size="icon"
              variant="ghost"
              onClick={clearSearch}
              data-testid="button-clear-search"
            >
              <X className="w-4 h-4" />
            </Button>
          )}
        </form>
        {searchTrackingId && (
          <p className="text-xs text-primary mt-2">Tracking: {searchTrackingId}</p>
        )}
      </div>

      {/* Top-right corner: Driver Mode link and Status */}
      <div className="absolute top-4 right-4 z-[1000] flex flex-col items-end gap-2 pointer-events-auto">
        <Link href="/driver">
          <button className="bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 px-4 py-2 rounded-xl text-sm font-medium transition-colors backdrop-blur-md flex items-center gap-2">
            <Navigation className="w-4 h-4" /> Driver Mode
          </button>
        </Link>
        <StatusBadge connected={isConnected} />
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
        zoom={18} 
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
