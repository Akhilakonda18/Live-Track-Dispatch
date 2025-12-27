import { useEffect, useRef } from 'react';
import { useMap, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

// Create a van icon as SVG
const createVanIcon = () => {
  return new L.DivIcon({
    className: 'van-marker-icon',
    html: `
      <div style="position: relative; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center;">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter: drop-shadow(0 0 4px rgba(14, 165, 233, 0.6));">
          <!-- Van body -->
          <rect x="2" y="8" width="20" height="10" rx="1" fill="#0ea5e9" stroke="white" stroke-width="1"/>
          <!-- Van cabin -->
          <rect x="2" y="4" width="6" height="4" rx="1" fill="#0ea5e9" stroke="white" stroke-width="1"/>
          <!-- Front wheel -->
          <circle cx="6" cy="18.5" r="1.5" fill="white" stroke="#0ea5e9" stroke-width="0.5"/>
          <!-- Back wheel -->
          <circle cx="18" cy="18.5" r="1.5" fill="white" stroke="#0ea5e9" stroke-width="0.5"/>
          <!-- Window -->
          <rect x="3" y="5" width="3.5" height="2.5" fill="rgba(255,255,255,0.3)" rx="0.5"/>
        </svg>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20]
  });
};

const vanIcon = createVanIcon();

interface MapMarkerProps {
  lat: number;
  lng: number;
}

export function MapMarker({ lat, lng }: MapMarkerProps) {
  const map = useMap();
  const markerRef = useRef<L.Marker | null>(null);

  useEffect(() => {
    if (markerRef.current) {
      // Update marker position
      markerRef.current.setLatLng([lat, lng]);
    }
    
    // Fly map to center on van - keeps map following the vehicle
    map.flyTo([lat, lng], map.getZoom(), {
      animate: true,
      duration: 2
    });
  }, [lat, lng, map]);

  return (
    <Marker ref={markerRef} position={[lat, lng]} icon={vanIcon}>
      <Popup className="font-sans text-sm font-medium">
        Van Location<br />
        <span className="text-xs text-muted-foreground font-mono">
          {lat.toFixed(4)}, {lng.toFixed(4)}
        </span>
      </Popup>
    </Marker>
  );
}
