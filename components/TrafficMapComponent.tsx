'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, Polyline, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

interface Region {
  id: string;
  name: string;
  lat: number;
  lon: number;
  currentScore: number;
}

interface TrafficRoad {
  coordinates: [number, number][];
  congestionLevel: number;
  name: string;
}

function MapUpdater({ regions }: { regions: Region[] }) {
  const map = useMap();
  
  useEffect(() => {
    if (regions.length > 0) {
      const bounds = regions.map(r => [r.lat, r.lon] as [number, number]);
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [regions, map]);
  
  return null;
}

export default function TrafficMapComponent() {
  const [regions, setRegions] = useState<Region[]>([]);
  const [trafficRoads, setTrafficRoads] = useState<TrafficRoad[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRegions();
    generateTrafficRoads();
  }, []);

  const fetchRegions = async () => {
    try {
      const response = await fetch('/api/regions');
      const data = await response.json();
      setRegions(data);
    } catch (error) {
      console.error('Failed to fetch regions:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateTrafficRoads = () => {
    const roads: TrafficRoad[] = [
      {
        name: 'Ring Road (North)',
        coordinates: [
          [28.7456, 77.0682],
          [28.7200, 77.1400],
          [28.6672, 77.2284],
        ],
        congestionLevel: 75,
      },
      {
        name: 'Outer Ring Road (East)',
        coordinates: [
          [28.6672, 77.2284],
          [28.6315, 77.2167],
          [28.5494, 77.2501],
        ],
        congestionLevel: 85,
      },
      {
        name: 'Mehrauli-Badarpur Road',
        coordinates: [
          [28.5244, 77.2066],
          [28.5494, 77.2501],
          [28.5677, 77.2430],
        ],
        congestionLevel: 65,
      },
      {
        name: 'Rohtak Road',
        coordinates: [
          [28.6519, 77.1904],
          [28.6400, 77.1500],
          [28.6315, 77.1200],
        ],
        congestionLevel: 90,
      },
      {
        name: 'NH-48 (Dwarka Expressway)',
        coordinates: [
          [28.5520, 77.0580],
          [28.5800, 77.1000],
          [28.6000, 77.1500],
        ],
        congestionLevel: 55,
      },
      {
        name: 'Inner Ring Road',
        coordinates: [
          [28.6315, 77.2167],
          [28.6200, 77.2000],
          [28.6100, 77.1800],
        ],
        congestionLevel: 80,
      },
    ];
    
    setTrafficRoads(roads);
  };

  const getColor = (score: number) => {
    if (score >= 70) return '#ef4444';
    if (score >= 50) return '#f59e0b';
    return '#22c55e';
  };

  const getRoadColor = (level: number) => {
    if (level >= 80) return '#dc2626';
    if (level >= 60) return '#f59e0b';
    if (level >= 40) return '#fbbf24';
    return '#10b981';
  };

  const getRoadWidth = (level: number) => {
    if (level >= 80) return 6;
    if (level >= 60) return 5;
    return 4;
  };

  if (loading) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const defaultCenter: [number, number] = regions.length > 0 
    ? [regions[0].lat, regions[0].lon]
    : [28.6315, 77.2167];

  return (
    <MapContainer
      center={defaultCenter}
      zoom={11}
      style={{ width: '100%', height: '100%' }}
      className="z-0"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      
      <MapUpdater regions={regions} />

      {trafficRoads.map((road, index) => (
        <Polyline
          key={index}
          positions={road.coordinates}
          pathOptions={{
            color: getRoadColor(road.congestionLevel),
            weight: getRoadWidth(road.congestionLevel),
            opacity: 0.8,
          }}
        >
          <Popup>
            <div className="p-2">
              <div className="font-bold text-gray-900 mb-1">{road.name}</div>
              <div className="text-sm text-gray-600">
                Congestion Level: <span className="font-semibold">{road.congestionLevel}</span>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {road.congestionLevel >= 80 ? 'Heavy Traffic' : 
                 road.congestionLevel >= 60 ? 'Moderate Traffic' : 
                 road.congestionLevel >= 40 ? 'Light Traffic' : 'Free Flow'}
              </div>
            </div>
          </Popup>
        </Polyline>
      ))}

      {regions.map((region) => (
        <CircleMarker
          key={region.id}
          center={[region.lat, region.lon]}
          radius={15}
          pathOptions={{
            fillColor: getColor(region.currentScore),
            color: '#fff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8,
          }}
        >
          <Popup>
            <div className="p-2">
              <div className="font-bold text-gray-900">{region.name}</div>
              <div className="text-sm text-gray-600">
                Score: <span className="font-semibold">{region.currentScore}</span>
              </div>
            </div>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
