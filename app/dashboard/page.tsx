'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const MapComponent = dynamic(() => import('@/components/MapComponent'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-gray-800">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
        <p className="text-gray-600 dark:text-gray-400">Loading map...</p>
      </div>
    </div>
  ),
});

interface Region {
  id: string;
  name: string;
  lat: number;
  lon: number;
  currentScore?: number;
}

export default function Dashboard() {
  const [regions, setRegions] = useState<Region[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTimeRange, setSelectedTimeRange] = useState('now');
  const [autoRefresh, setAutoRefresh] = useState(true);

  useEffect(() => {
    fetchRegions();

    if (autoRefresh) {
      const interval = setInterval(fetchRegions, 30000);
      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  const fetchRegions = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/regions');
      const data = await res.json();
      // ensure data is always array
      if (Array.isArray(data)) setRegions(data);
      else setRegions([]);
    } catch (error) {
      console.error('Failed to fetch regions:', error);
      setRegions([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setLoading(true);
    try {
      await fetch('/api/refresh', { method: 'POST' });
      await fetchRegions();
    } catch (error) {
      console.error('Failed to refresh:', error);
    } finally {
      setLoading(false);
    }
  };

  // Safe filtering
  const safeScore = (score?: number) => score ?? 0;

  const highRegions = regions.filter(r => safeScore(r.currentScore) > 70);
  const mediumRegions = regions.filter(
    r => safeScore(r.currentScore) > 40 && safeScore(r.currentScore) <= 70
  );
  const lowRegions = regions.filter(r => safeScore(r.currentScore) <= 40);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">
            Traffic Congestion Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Real-time and predictive traffic congestion visualization
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Total Regions</p>
                <p className="text-3xl font-bold text-blue-600">{regions.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* High Risk */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">High Risk</p>
                <p className="text-3xl font-bold text-red-600">{highRegions.length}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-red-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Medium Risk */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Medium Risk</p>
                <p className="text-3xl font-bold text-yellow-600">{mediumRegions.length}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-yellow-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Low Risk */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Low Risk</p>
                <p className="text-3xl font-bold text-green-600">{lowRegions.length}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Map Controls */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden mb-6">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between gap-2 flex-wrap">
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedTimeRange('now')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedTimeRange === 'now'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                Current
              </button>
              <button
                onClick={() => setSelectedTimeRange('6h')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedTimeRange === '6h'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                +6 Hours
              </button>
              <button
                onClick={() => setSelectedTimeRange('24h')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedTimeRange === '24h'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                +24 Hours
              </button>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setAutoRefresh(!autoRefresh)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  autoRefresh
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                Auto-Refresh {autoRefresh ? 'On' : 'Off'}
              </button>
              <button
                onClick={handleRefresh}
                disabled={loading}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Refreshing...' : 'Refresh Now'}
              </button>
            </div>
          </div>

          <div className="h-[600px]">
            <MapComponent regions={regions} />
          </div>
        </div>

        {/* Regions Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Regions Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {regions.map(region => (
              <Link
                key={region.id}
                href={`/forecast/${region.id}`}
                className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-lg transition-all transform hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-800 dark:text-white">{region.name}</h3>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      safeScore(region.currentScore) > 70
                        ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                        : safeScore(region.currentScore) > 40
                        ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                        : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    }`}
                  >
                    {safeScore(region.currentScore)}
                  </span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {region.lat.toFixed(4)}, {region.lon.toFixed(4)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
