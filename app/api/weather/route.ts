import { NextResponse } from "next/server";
import axios from "axios";

const API_KEY = "23c2adf1acd73c8b0087347231a836ec"; // your key here

const cities = [
  { name: "Delhi", lat: 28.7041, lon: 77.1025 },
  { name: "Noida", lat: 28.5355, lon: 77.3910 },
  { name: "Lucknow", lat: 26.8467, lon: 80.9462 }
];

export async function GET() {
  try {
    const weatherData = await Promise.all(
      cities.map(async (city) => {
        const current = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?lat=${city.lat}&lon=${city.lon}&appid=${API_KEY}&units=metric`
        );

        const forecast = await axios.get(
          `https://api.openweathermap.org/data/2.5/forecast?lat=${city.lat}&lon=${city.lon}&appid=${API_KEY}&units=metric`
        );

        const hourlyForecast = forecast.data.list.slice(0, 6).map((f: any) => ({
          hour: new Date(f.dt * 1000).toLocaleTimeString([], { hour: "numeric" }),
          temp: Math.round(f.main.temp),
          condition: f.weather[0].main,
          rainChance: f.pop ? Math.round(f.pop * 100) : 0,
        }));

        return {
          region: city.name,
          temperature: Math.round(current.data.main.temp),
          humidity: current.data.main.humidity,
          windSpeed: Math.round(current.data.wind.speed),
          precipitation: current.data.rain?.["1h"] ? Math.round(current.data.rain["1h"]) : 0,
          visibility: current.data.visibility / 1000,
          pressure: current.data.main.pressure,
          condition: current.data.weather[0].main,
          forecast: hourlyForecast
        };
      })
    );

    return NextResponse.json(weatherData);
  } catch (error) {
    console.error("Live Weather Error:", error);
    return NextResponse.json({ error: "Failed to fetch live weather" }, { status: 500 });
  }
}
