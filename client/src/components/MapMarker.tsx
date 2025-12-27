import { useEffect, useRef } from 'react';
import { useMap, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

// Create a custom icon instance with smooth transitions
const customIcon = new L.DivIcon({
  className: 'custom-marker-icon',
  html: `
    <div style="position: relative; width: 24px; height: 24px;">
      <div class="pulse-ring"></div>
      <div style="
        background-color: #0ea5e9; 
        width: 12px; 
        height: 12px; 
        border-radius: 50%; 
        border: 2px solid white;
        position: absolute;
        top: -3px;
        left: -3px;
        box-shadow: 0 0 10px rgba(14, 165, 233, 0.5);
        transition: all 3s ease-in-out;
      "></div>
    </div>
  `,
  iconSize: [24, 24],
  iconAnchor: [3, 3]
});

interface MapMarkerProps {
  lat: number;
  lng: number;
}

export function MapMarker({ lat, lng }: MapMarkerProps) {
  const map = useMap();
  const markerRef = useRef<L.Marker | null>(null);

  useEffect(() => {
    if (markerRef.current) {
      // Smoothly animate to the new position over 3 seconds (matching the update interval)
      markerRef.current.setLatLng([lat, lng]);
    }
  }, [lat, lng]);

  return (
    <Marker ref={markerRef} position={[lat, lng]} icon={customIcon}>
      <Popup className="font-sans text-sm font-medium">
        Driver Location<br />
        <span className="text-xs text-muted-foreground font-mono">
          {lat.toFixed(4)}, {lng.toFixed(4)}
        </span>
      </Popup>
    </Marker>
  );
}
