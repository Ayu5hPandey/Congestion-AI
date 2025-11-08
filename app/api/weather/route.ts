import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    const regions = await prisma.region.findMany({
      select: { id: true, name: true, lat: true, lon: true },
    });

    const weatherData = regions.map(region => {
      const temp = 28 + Math.random() * 10;
      const humidity = 60 + Math.random() * 30;
      const conditions = ['Clear', 'Partly Cloudy', 'Cloudy', 'Light Rain', 'Rain'];
      const condition = conditions[Math.floor(Math.random() * conditions.length)];
      
      const forecast = Array.from({ length: 24 }, (_, i) => ({
        hour: `${i.toString().padStart(2, '0')}:00`,
        temp: Math.round(temp + Math.sin(i / 4) * 5),
        condition: i % 6 === 0 ? 'Light Rain' : i % 3 === 0 ? 'Cloudy' : 'Clear',
        rainChance: Math.round(20 + Math.random() * 40),
      }));

      return {
        region: region.name,
        temperature: Math.round(temp),
        humidity: Math.round(humidity),
        windSpeed: Math.round(10 + Math.random() * 20),
        precipitation: Math.round(Math.random() * 60),
        visibility: Math.round(8 + Math.random() * 4),
        pressure: Math.round(1010 + Math.random() * 20),
        condition,
        forecast,
      };
    });

    return NextResponse.json(weatherData);
  } catch (error) {
    console.error('Weather API error:', error);
    return NextResponse.json({ error: 'Failed to fetch weather data' }, { status: 500 });
  }
}
