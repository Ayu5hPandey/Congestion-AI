'use client';

import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import { Cloud, CloudRain, Sun, Wind, Droplet, Thermometer, Eye, Gauge } from 'lucide-react';

interface WeatherData {
  region: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  precipitation: number;
  visibility: number;
  pressure: number;
  condition: string;
  forecast: Array<{
    hour: string;
    temp: number;
    condition: string;
    rainChance: number;
  }>;
}

export default function WeatherPage() {
  const [weatherData, setWeatherData] = useState<WeatherData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  useEffect(() => {
    fetchWeatherData();
  }, []);

  const fetchWeatherData = async () => {
    try {
      const response = await fetch('/api/weather');
      const data = await response.json();
      setWeatherData(data);
      if (data.length > 0 && !selectedRegion) {
        setSelectedRegion(data[0].region);
      }
    } catch (error) {
      console.error('Failed to fetch weather data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getWeatherIcon = (condition: string) => {
    const cond = condition.toLowerCase();
    if (cond.includes('rain')) return <CloudRain className="w-8 h-8 text-blue-500" />;
    if (cond.includes('cloud')) return <Cloud className="w-8 h-8 text-gray-500" />;
    return <Sun className="w-8 h-8 text-yellow-500" />;
  };
  const selectedWeather = Array.isArray(weatherData)
  ? weatherData.find(w => w.region === selectedRegion)
  : null;


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Weather Forecast</h1>
          <p className="text-gray-600">Detailed weather conditions affecting traffic predictions</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Region Selector */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Select Region</h2>
                <div className="space-y-2">
                  {weatherData.map((weather) => (
                    <button
                      key={weather.region}
                      onClick={() => setSelectedRegion(weather.region)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                        selectedRegion === weather.region
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{weather.region}</span>
                        {getWeatherIcon(weather.condition)}
                      </div>
                      <div className="text-sm mt-1 opacity-90">
                        {weather.temperature}°C • {weather.condition}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Weather Details */}
            {selectedWeather && (
              <div className="lg:col-span-2 space-y-6">
                {/* Current Conditions */}
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-8 text-white">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-3xl font-bold mb-2">{selectedWeather.region}</h2>
                      <p className="text-blue-100">{selectedWeather.condition}</p>
                    </div>
                    {getWeatherIcon(selectedWeather.condition)}
                  </div>
                  
                  <div className="text-6xl font-bold mb-6">
                    {selectedWeather.temperature}°C
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <Droplet className="w-5 h-5" />
                        <span className="text-sm">Humidity</span>
                      </div>
                      <div className="text-2xl font-bold">{selectedWeather.humidity}%</div>
                    </div>

                    <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <Wind className="w-5 h-5" />
                        <span className="text-sm">Wind Speed</span>
                      </div>
                      <div className="text-2xl font-bold">{selectedWeather.windSpeed} km/h</div>
                    </div>

                    <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <CloudRain className="w-5 h-5" />
                        <span className="text-sm">Precipitation</span>
                      </div>
                      <div className="text-2xl font-bold">{selectedWeather.precipitation}%</div>
                    </div>

                    <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <Eye className="w-5 h-5" />
                        <span className="text-sm">Visibility</span>
                      </div>
                      <div className="text-2xl font-bold">{selectedWeather.visibility} km</div>
                    </div>

                    <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <Gauge className="w-5 h-5" />
                        <span className="text-sm">Pressure</span>
                      </div>
                      <div className="text-2xl font-bold">{selectedWeather.pressure} hPa</div>
                    </div>

                    <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <Thermometer className="w-5 h-5" />
                        <span className="text-sm">Feels Like</span>
                      </div>
                      <div className="text-2xl font-bold">{selectedWeather.temperature - 2}°C</div>
                    </div>
                  </div>
                </div>

                {/* Hourly Forecast */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">24-Hour Forecast</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {selectedWeather.forecast.map((hour, index) => (
                      <div key={index} className="bg-gray-50 rounded-lg p-4 text-center">
                        <div className="text-sm text-gray-600 mb-2">{hour.hour}</div>
                        <div className="flex justify-center mb-2">
                          {getWeatherIcon(hour.condition)}
                        </div>
                        <div className="text-lg font-bold text-gray-900 mb-1">{hour.temp}°C</div>
                        <div className="text-xs text-blue-600">{hour.rainChance}% rain</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Traffic Impact */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Weather Impact on Traffic</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                      <CloudRain className="w-6 h-6 text-yellow-600 mt-1" />
                      <div>
                        <h4 className="font-semibold text-gray-900">Precipitation Alert</h4>
                        <p className="text-sm text-gray-600 mt-1">
                          {selectedWeather.precipitation}% chance of rain may reduce visibility and increase congestion by 15-20%.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <Wind className="w-6 h-6 text-blue-600 mt-1" />
                      <div>
                        <h4 className="font-semibold text-gray-900">Wind Conditions</h4>
                        <p className="text-sm text-gray-600 mt-1">
                          Current wind speed of {selectedWeather.windSpeed} km/h is within normal range. No significant impact on traffic flow.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 bg-green-50 rounded-lg border border-green-200">
                      <Eye className="w-6 h-6 text-green-600 mt-1" />
                      <div>
                        <h4 className="font-semibold text-gray-900">Visibility Status</h4>
                        <p className="text-sm text-gray-600 mt-1">
                          Good visibility of {selectedWeather.visibility} km. Optimal conditions for safe driving.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
