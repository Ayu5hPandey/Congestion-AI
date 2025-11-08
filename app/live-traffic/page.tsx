'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Navigation from '@/components/Navigation';
import { Radio, AlertTriangle, CheckCircle, Clock, RefreshCw } from 'lucide-react';

const MapComponent = dynamic(() => import('@/components/TrafficMapComponent'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-gray-100">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  ),
});

interface TrafficIncident {
  id: string;
  type: 'accident' | 'construction' | 'congestion' | 'event';
  location: string;
  severity: 'low' | 'medium' | 'high';
  description: string;
  time: string;
}

export default function LiveTrafficPage() {
  const [incidents, setIncidents] = useState<TrafficIncident[]>([]);
  const [loading, setLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [autoRefresh, setAutoRefresh] = useState(true);

  useEffect(() => {
    fetchIncidents();
    
    if (autoRefresh) {
      const interval = setInterval(() => {
        fetchIncidents();
      }, 30000);
      
      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  const fetchIncidents = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/incidents');
      const data = await response.json();
      setIncidents(data);
      setLastUpdate(new Date());
    } catch (error) {
      console.error('Failed to fetch incidents:', error);
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getIncidentIcon = (type: string) => {
    switch (type) {
      case 'accident': return <AlertTriangle className="w-5 h-5" />;
      case 'construction': return <Clock className="w-5 h-5" />;
      case 'congestion': return <Radio className="w-5 h-5" />;
      case 'event': return <CheckCircle className="w-5 h-5" />;
      default: return <Radio className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-red-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Live Traffic Monitor</h1>
            <p className="text-gray-600">Real-time traffic conditions and incidents</p>
          </div>
          
          <div className="flex items-center gap-4">
            <button
              onClick={() => setAutoRefresh(!autoRefresh)}
              className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                autoRefresh
                  ? 'bg-green-600 text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Radio className={`w-4 h-4 ${autoRefresh ? 'animate-pulse' : ''}`} />
              {autoRefresh ? 'Auto-Refresh On' : 'Auto-Refresh Off'}
            </button>
            
            <button
              onClick={fetchIncidents}
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all shadow-md flex items-center gap-2 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh Now
            </button>
          </div>
        </div>

        <div className="text-sm text-gray-500 mb-6">
          Last updated: {lastUpdate.toLocaleTimeString()}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg overflow-hidden" style={{ height: '600px' }}>
            <MapComponent />
          </div>

          {/* Incidents List */}
          <div className="bg-white rounded-xl shadow-lg p-6 overflow-y-auto" style={{ maxHeight: '600px' }}>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Active Incidents</h2>
            
            {incidents.length === 0 ? (
              <div className="text-center py-8">
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <p className="text-gray-600">No active incidents</p>
              </div>
            ) : (
              <div className="space-y-3">
                {incidents.map((incident) => (
                  <div
                    key={incident.id}
                    className={`p-4 rounded-lg border-2 ${getSeverityColor(incident.severity)}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-1">
                        {getIncidentIcon(incident.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold capitalize">{incident.type}</span>
                          <span className="text-xs uppercase font-bold">{incident.severity}</span>
                        </div>
                        <div className="text-sm font-medium mb-1">{incident.location}</div>
                        <p className="text-sm opacity-90">{incident.description}</p>
                        <div className="text-xs mt-2 opacity-75">{incident.time}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Traffic Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-gray-600">High Severity</span>
            </div>
            <div className="text-3xl font-bold text-gray-900">
              {incidents.filter(i => i.severity === 'high').length}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span className="text-gray-600">Medium Severity</span>
            </div>
            <div className="text-3xl font-bold text-gray-900">
              {incidents.filter(i => i.severity === 'medium').length}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-gray-600">Low Severity</span>
            </div>
            <div className="text-3xl font-bold text-gray-900">
              {incidents.filter(i => i.severity === 'low').length}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <Radio className="w-5 h-5 text-blue-600" />
              <span className="text-gray-600">Total Active</span>
            </div>
            <div className="text-3xl font-bold text-gray-900">{incidents.length}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
