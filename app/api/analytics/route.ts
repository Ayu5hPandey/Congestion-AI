import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const range = searchParams.get('range') || '7d';

    const hourlyTrends = Array.from({ length: 24 }, (_, i) => ({
      hour: `${i.toString().padStart(2, '0')}:00`,
      avgCongestion: Math.round(40 + Math.sin(i / 4) * 20 + Math.random() * 10),
      volume: Math.round(500 + Math.sin(i / 3) * 300 + Math.random() * 100),
    }));

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const dailyPatterns = days.map(day => ({
      day,
      avgScore: Math.round(50 + Math.random() * 30),
      peakHours: Math.round(2 + Math.random() * 4),
    }));

    const regions = await prisma.region.findMany({
      select: { name: true },
      take: 6,
    });

    const regionComparison = regions.map(region => ({
      region: region.name,
      avgCongestion: Math.round(40 + Math.random() * 40),
      incidents: Math.round(50 + Math.random() * 150),
    }));

    const topRegions = regions.map((region, index) => ({
      name: region.name,
      score: Math.round(80 - index * 5 - Math.random() * 10),
      trend: Math.random() > 0.5 ? 'up' as const : 'down' as const,
    }));

    const analytics = {
      hourlyTrends,
      dailyPatterns,
      regionComparison,
      topRegions,
    };

    return NextResponse.json(analytics);
  } catch (error) {
    console.error('Analytics API error:', error);
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 });
  }
}
