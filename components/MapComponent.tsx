"use client";

import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from "react-leaflet";
import { useEffect } from "react";
import "leaflet/dist/leaflet.css";

interface Region {
  id: string;
  name: string;
  lat: number;
  lon: number;
  currentScore?: number;
}

interface MapComponentProps {
  regions: Region[];
}

function MapUpdater({ regions }: { regions: Region[] }) {
  const map = useMap();
  
  useEffect(() => {
    if (regions.length > 0) {
      const bounds = regions.map(r => [r.lat, r.lon] as [number, number]);
      if (bounds.length > 0) {
        map.fitBounds(bounds, { padding: [50, 50] });
      }
    }
  }, [regions, map]);

  return null;
}

export default function MapComponent({ regions }: MapComponentProps) {
  const getColor = (score: number) => {
    if (score > 70) return "#EF4444";
    if (score > 40) return "#F59E0B";
    return "#10B981";
  };

  const getRadius = (score: number) => {
    return 10 + (score / 100) * 20;
  };

  return (
    <MapContainer
      center={[51.1657, 10.4515]}
      zoom={6}
      style={{ height: "100%", width: "100%" }}
      className="z-0"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapUpdater regions={regions} />
      {regions.map((region) => {
        const score = region.currentScore || 0;
        return (
          <CircleMarker
            key={region.id}
            center={[region.lat, region.lon]}
            radius={getRadius(score)}
            fillColor={getColor(score)}
            color={getColor(score)}
            fillOpacity={0.6}
            opacity={0.8}
          >
            <Popup>
              <div className="p-2">
                <h3 className="font-bold text-lg mb-1">{region.name}</h3>
                <p className="text-sm mb-1">
                  Congestion Score: <span className="font-semibold">{score}</span>
                </p>
                <p className="text-xs text-gray-600">
                  Lat: {region.lat.toFixed(4)}, Lon: {region.lon.toFixed(4)}
                </p>
                <a
                  href={`/forecast/${region.id}`}
                  className="inline-block mt-2 px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
                >
                  View Forecast
                </a>
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
