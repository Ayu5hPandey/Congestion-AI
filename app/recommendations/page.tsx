"use client";

import { useState, useEffect } from "react";

interface Recommendation {
  id: string;
  title: string;
  description: string;
  severity: "high" | "medium" | "low";
  region: string;
  timeframe: string;
  action: string;
}

const mockRecommendations: Recommendation[] = [
  {
    id: "rec-1-high",
    title: "High Congestion Alert: Downtown",
    description: "Severe traffic congestion expected in Downtown with a predicted score of 85 at 10:00 AM.",
    severity: "high",
    region: "Downtown",
    timeframe: "Today at 10:00 AM",
    action: "Reroute deliveries around Downtown or schedule 2-3 hours earlier/later."
  },
  {
    id: "rec-2-medium",
    title: "Moderate Traffic Expected: Uptown",
    description: "Uptown will experience moderate congestion over the next 24 hours with sustained elevated traffic levels.",
    severity: "medium",
    region: "Uptown",
    timeframe: "Next 24 hours",
    action: "Plan routes with buffer time. Consider using real-time traffic updates for dynamic rerouting."
  },
  {
    id: "rec-3-low",
    title: "Optimal Routing Through Midtown",
    description: "Midtown shows consistently low congestion scores, making it an ideal route for time-sensitive deliveries.",
    severity: "low",
    region: "Midtown",
    timeframe: "Next 24-48 hours",
    action: "Prioritize routes through Midtown for express deliveries and time-critical shipments."
  },
  {
    id: "rec-4-high",
    title: "High Congestion Alert: Airport Zone",
    description: "Severe congestion expected in Airport Zone with a predicted score of 78 at 2:00 PM.",
    severity: "high",
    region: "Airport Zone",
    timeframe: "Today at 2:00 PM",
    action: "Avoid Airport Zone during peak hours or reroute using adjacent roads."
  },
  {
    id: "rec-5-medium",
    title: "Moderate Traffic Expected: Riverside",
    description: "Riverside will have moderate congestion for the next 24 hours with elevated traffic.",
    severity: "medium",
    region: "Riverside",
    timeframe: "Next 24 hours",
    action: "Adjust delivery schedules to avoid delays and monitor real-time traffic."
  }
];

export default function RecommendationsPage() {
  // Initialize state directly with mockRecommendations
  const [recommendations, setRecommendations] = useState<Recommendation[]>(mockRecommendations);
  const [loading, setLoading] = useState(false); // No loading needed for mock data
  const [filter, setFilter] = useState<"all" | "high" | "medium" | "low">("all");

  const filteredRecommendations =
    filter === "all"
      ? recommendations
      : recommendations.filter((r) => r.severity === filter);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 border-red-200 dark:border-red-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 border-yellow-200 dark:border-yellow-800";
      case "low":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 border-green-200 dark:border-green-800";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200 border-gray-200 dark:border-gray-800";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "high":
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        );
      case "medium":
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case "low":
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading recommendations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">
            AI-Powered Recommendations
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Actionable insights for fleet optimization and route planning
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {/* Total */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800 dark:text-white">
                  {recommendations.length}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total</p>
              </div>
            </div>
          </div>

          {/* High */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800 dark:text-white">
                  {recommendations.filter((r) => r.severity === "high").length}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">High Priority</p>
              </div>
            </div>
          </div>

          {/* Medium */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800 dark:text-white">
                  {recommendations.filter((r) => r.severity === "medium").length}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Medium Priority</p>
              </div>
            </div>
          </div>

          {/* Low */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800 dark:text-white">
                  {recommendations.filter((r) => r.severity === "low").length}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Low Priority</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6">
          <div className="flex gap-2">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filter === "all"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter("high")}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filter === "high"
                  ? "bg-red-500 text-white"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
              }`}
            >
              High Priority
            </button>
            <button
              onClick={() => setFilter("medium")}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filter === "medium"
                  ? "bg-yellow-500 text-white"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
              }`}
            >
              Medium Priority
            </button>
            <button
              onClick={() => setFilter("low")}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filter === "low"
                  ? "bg-green-500 text-white"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
              }`}
            >
              Low Priority
            </button>
          </div>
        </div>

        {/* Recommendations List */}
        <div className="space-y-4">
          {filteredRecommendations.map((rec) => (
            <div
              key={rec.id}
              className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border-l-4 ${
                rec.severity === "high"
                  ? "border-red-500"
                  : rec.severity === "medium"
                  ? "border-yellow-500"
                  : "border-green-500"
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${getSeverityColor(rec.severity)}`}>
                  {getSeverityIcon(rec.severity)}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-1">
                        {rec.title}
                      </h3>
                      <div className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          </svg>
                          {rec.region}
                        </span>
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {rec.timeframe}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${getSeverityColor(
                        rec.severity
                      )}`}
                    >
                      {rec.severity}
                    </span>
                  </div>
                  
                  <p className="text-gray-700 dark:text-gray-300 mb-4">
                    {rec.description}
                  </p>
                  
                  <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                    <p className="text-sm font-semibold text-blue-900 dark:text-blue-200 mb-1">
                      Recommended Action:
                    </p>
                    <p className="text-sm text-blue-800 dark:text-blue-300">
                      {rec.action}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {filteredRecommendations.length === 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-12 text-center">
              <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                No recommendations available for the selected filter.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
