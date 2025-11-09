'use client';

import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TrendingUp, TrendingDown, Calendar, Clock, MapPin, Activity } from 'lucide-react';

interface AnalyticsData {
  hourlyTrends: Array<{ hour: string; avgCongestion: number; volume: number }>;
  dailyPatterns: Array<{ day: string; avgScore: number; peakHours: number }>;
  regionComparison: Array<{ region: string; avgCongestion: number; incidents: number }>;
  topRegions: Array<{ name: string; score: number; trend: 'up' | 'down' }>;
}

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData>({
    hourlyTrends: [],
    dailyPatterns: [],
    regionComparison: [],
    topRegions: [],
  });
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<'24h' | '7d' | '30d'>('7d');

  useEffect(() => {
    fetchAnalytics();
  }, [timeRange]);

  const fetchAnalytics = async () => {
    try {
      const response = await fetch(`/api/analytics?range=${timeRange}`);
      const analyticsData = await response.json();
      // Ensure all keys exist even if API is missing some
      setData({
        hourlyTrends: analyticsData.hourlyTrends || [],
        dailyPatterns: analyticsData.dailyPatterns || [],
        regionComparison: analyticsData.regionComparison || [],
        topRegions: analyticsData.topRegions || [],
      });
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
      // fallback empty arrays
      setData({
        hourlyTrends: [],
        dailyPatterns: [],
        regionComparison: [],
        topRegions: [],
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Traffic Analytics</h1>
            <p className="text-gray-600">Historical trends and performance insights</p>
          </div>

          <div className="flex gap-2">
            {(['24h', '7d', '30d'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  timeRange === range
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                {range === '24h' ? '24 Hours' : range === '7d' ? '7 Days' : '30 Days'}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <Activity className="w-8 h-8 text-blue-600" />
                  <span className="text-sm text-green-600 font-medium flex items-center gap-1">
                    <TrendingDown className="w-4 h-4" /> 12%
                  </span>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">58.3</div>
                <div className="text-sm text-gray-600">Avg Congestion Score</div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <Clock className="w-8 h-8 text-purple-600" />
                  <span className="text-sm text-red-600 font-medium flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" /> 8%
                  </span>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">18:00</div>
                <div className="text-sm text-gray-600">Peak Hour</div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <MapPin className="w-8 h-8 text-orange-600" />
                  <span className="text-sm text-green-600 font-medium flex items-center gap-1">
                    <TrendingDown className="w-4 h-4" /> 5%
                  </span>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">847</div>
                <div className="text-sm text-gray-600">Active Incidents</div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <Calendar className="w-8 h-8 text-green-600" />
                  <span className="text-sm text-green-600 font-medium flex items-center gap-1">
                    <TrendingDown className="w-4 h-4" /> 15%
                  </span>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">93.2%</div>
                <div className="text-sm text-gray-600">Prediction Accuracy</div>
              </div>
            </div>

            {/* Hourly Trends */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Hourly Congestion Trends</h2>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={data.hourlyTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="avgCongestion" stroke="#8b5cf6" fill="#c4b5fd" name="Avg Congestion" />
                  <Area type="monotone" dataKey="volume" stroke="#3b82f6" fill="#93c5fd" name="Traffic Volume" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Daily Patterns & Region Comparison */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Daily Patterns</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={data.dailyPatterns}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="avgScore" fill="#8b5cf6" name="Avg Score" />
                    <Bar dataKey="peakHours" fill="#f59e0b" name="Peak Hours" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Region Comparison</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={data.regionComparison} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="region" type="category" width={120} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="avgCongestion" fill="#3b82f6" name="Avg Congestion" />
                    <Bar dataKey="incidents" fill="#ef4444" name="Incidents" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Top Congested Regions */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Most Congested Regions</h2>
              <div className="space-y-3">
                {data.topRegions.map((region, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                        index === 0 ? 'bg-yellow-400 text-yellow-900' :
                        index === 1 ? 'bg-gray-300 text-gray-700' :
                        index === 2 ? 'bg-orange-400 text-orange-900' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {index + 1}
                      </div>
                      <span className="font-medium text-gray-900">{region.name}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-900">{region.score}</div>
                        <div className="text-xs text-gray-500">Avg Score</div>
                      </div>
                      {region.trend === 'up' ? (
                        <TrendingUp className="w-6 h-6 text-red-500" />
                      ) : (
                        <TrendingDown className="w-6 h-6 text-green-500" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
