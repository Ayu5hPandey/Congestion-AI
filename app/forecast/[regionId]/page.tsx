"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from "recharts";
import { format } from "date-fns";

interface Forecast {
  id: string;
  timestamp: string;
  score: number;
  factors: Array<{ name: string; impact: number }>;
}

interface Region {
  id: string;
  name: string;
  lat: number;
  lon: number;
}

export default function ForecastPage() {
  const params = useParams();
  const regionId = params.regionId as string;
  
  const [region, setRegion] = useState<Region | null>(null);
  const [forecasts, setForecasts] = useState<Forecast[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedForecast, setSelectedForecast] = useState<Forecast | null>(null);

  useEffect(() => {
    fetchForecastData();
  }, [regionId]);

  const fetchForecastData = async () => {
    try {
      const regionsRes = await fetch("/api/regions");
      const regionsData = await regionsRes.json();
      const regionData = regionsData.find((r: Region) => r.id === regionId);
      setRegion(regionData);

      const now = new Date();
      const end = new Date(now.getTime() + 72 * 60 * 60 * 1000);
      const forecastRes = await fetch(
        `/api/forecast?regionId=${regionId}&start=${now.toISOString()}&end=${end.toISOString()}`
      );
      const forecastData = await forecastRes.json();
      setForecasts(forecastData);
      
      if (forecastData.length > 0) {
        setSelectedForecast(forecastData[0]);
      }
    } catch (error) {
      console.error("Failed to fetch forecast data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading forecast data...</p>
        </div>
      </div>
    );
  }

  if (!region) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 dark:text-gray-400">Region not found</p>
        </div>
      </div>
    );
  }

  const chartData = forecasts.map(f => ({
    time: format(new Date(f.timestamp), "MMM dd HH:mm"),
    score: f.score,
    timestamp: f.timestamp,
  }));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">
            {region.name} - 72-Hour Forecast
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Location: {region.lat.toFixed(4)}, {region.lon.toFixed(4)}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-xl shadow-lg text-white">
            <div className="flex items-center justify-between mb-2">
              <p className="text-blue-100">Current Score</p>
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <p className="text-4xl font-bold">{forecasts[0]?.score.toFixed(0) || 0}</p>
            <p className="text-sm text-blue-100 mt-2">Updated just now</p>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-xl shadow-lg text-white">
            <div className="flex items-center justify-between mb-2">
              <p className="text-purple-100">Peak Congestion</p>
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <p className="text-4xl font-bold">
              {forecasts.length > 0 ? Math.max(...forecasts.map(f => f.score)).toFixed(0) : 0}
            </p>
            <p className="text-sm text-purple-100 mt-2">Next 72 hours</p>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-xl shadow-lg text-white">
            <div className="flex items-center justify-between mb-2">
              <p className="text-green-100">Average Score</p>
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <p className="text-4xl font-bold">
              {forecasts.length > 0
                ? (forecasts.reduce((sum, f) => sum + f.score, 0) / forecasts.length).toFixed(0)
                : 0}
            </p>
            <p className="text-sm text-green-100 mt-2">Forecast period</p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            Congestion Score Timeline
          </h2>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="time"
                tick={{ fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(255, 255, 255, 0.95)",
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#3B82F6"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
                name="Congestion Score"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            Contributing Factors
          </h2>
          
          {selectedForecast && selectedForecast.factors && selectedForecast.factors.length > 0 ? (
            <div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Select Time Point:
                </label>
                <select
                  value={selectedForecast.timestamp}
                  onChange={(e) => {
                    const forecast = forecasts.find(f => f.timestamp === e.target.value);
                    if (forecast) setSelectedForecast(forecast);
                  }}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
                >
                  {forecasts.map((f) => (
                    <option key={f.timestamp} value={f.timestamp}>
                      {format(new Date(f.timestamp), "MMM dd, yyyy HH:mm")} - Score: {f.score.toFixed(0)}
                    </option>
                  ))}
                </select>
              </div>

              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={selectedForecast.factors}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis domain={[0, 1]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(255, 255, 255, 0.95)",
                      border: "1px solid #ccc",
                      borderRadius: "8px",
                    }}
                    formatter={(value: number) => `${(value * 100).toFixed(1)}%`}
                  />
                  <Legend />
                  <Bar dataKey="impact" fill="#8B5CF6" name="Impact Factor" />
                </BarChart>
              </ResponsiveContainer>

              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                {selectedForecast.factors.map((factor, index) => (
                  <div
                    key={index}
                    className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-gray-800 dark:text-white">
                        {factor.name}
                      </span>
                      <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm font-medium">
                        {(factor.impact * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full transition-all"
                        style={{ width: `${factor.impact * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-gray-600 dark:text-gray-400">
              No factor data available for this time period.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
