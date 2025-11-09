'use client';

import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { useEffect } from "react";
import "leaflet/dist/leaflet.css";

// Fix Leaflet icon in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

interface TrafficAlert {
  id: string;
  lat: number;
  lng: number;
  severity: 'low' | 'medium' | 'high';
  route: string;
}

interface TrafficMapProps {
  alerts?: TrafficAlert[]; // make optional
}

function MapUpdater({ alerts }: { alerts: TrafficAlert[] }) {
  const map = useMap();
  useEffect(() => {
    if (alerts.length > 0) {
      const bounds = alerts.map(a => [a.lat, a.lng] as [number, number]);
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [alerts, map]);
  return null;
}

export default function TrafficMapComponent({ alerts = [] }: TrafficMapProps) { // default empty array
  const getMarkerColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'red';
      case 'medium': return 'orange';
      case 'low': return 'green';
      default: return 'blue';
    }
  };

  return (
    <MapContainer
      center={[28.6139, 77.209]} // default Delhi
      zoom={12}
      style={{ width: '100%', height: '600px' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapUpdater alerts={alerts} />
      {alerts.map(alert => (
        <Marker
          key={alert.id}
          position={[alert.lat, alert.lng]}
          icon={new L.Icon({
            iconUrl:
              alert.severity === 'high'
                ? "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-red.png"
                : alert.severity === 'medium'
                ? "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-orange.png"
                : "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-green.png",
            shadowUrl:
              "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
            iconSize: [25, 41],
            iconAnchor: [12, 41],
            popupAnchor: [1, -34],
            shadowSize: [41, 41],
          })}
        >
          <Popup>
            <strong>Route:</strong> {alert.route} <br />
            <strong>Severity:</strong> {alert.severity}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
