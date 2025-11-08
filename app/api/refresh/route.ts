import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST() {
  try {
    await prisma.dataSource.updateMany({
      data: {
        lastFetched: new Date(),
        status: "active",
      },
    });

    const regions = await prisma.region.findMany();
    const now = new Date();
    const forecasts = [];

    for (const region of regions) {
      for (let i = 0; i < 72; i++) {
        const timestamp = new Date(now.getTime() + i * 60 * 60 * 1000);
        const hour = timestamp.getHours();
        const isRushHour = (hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19);
        const isWeekend = timestamp.getDay() === 0 || timestamp.getDay() === 6;

        let baseScore = 40 + Math.random() * 10;
        if (isRushHour && !isWeekend) baseScore += 25;
        if (isWeekend) baseScore -= 10;

        const weatherVariation = Math.sin(i / 12) * 15;
        const randomVariation = Math.random() * 10;
        const score = Math.max(0, Math.min(100, baseScore + weatherVariation + randomVariation));

        forecasts.push({
          regionId: region.id,
          timestamp,
          score,
          factors: [
            { name: "Traffic Volume", impact: 0.30 + Math.random() * 0.15 },
            { name: "Weather Conditions", impact: 0.15 + Math.random() * 0.10 },
            { name: "Time of Day", impact: isRushHour ? 0.35 : 0.20 },
            { name: "Events", impact: Math.random() * 0.15 },
            { name: "Road Incidents", impact: Math.random() * 0.10 },
          ],
        });
      }
    }

    await prisma.forecast.deleteMany({
      where: {
        timestamp: {
          lt: new Date(now.getTime() - 24 * 60 * 60 * 1000),
        },
      },
    });

    await prisma.forecast.createMany({
      data: forecasts,
      skipDuplicates: true,
    });

    return NextResponse.json({
      message: "Data refreshed successfully",
      forecastsCreated: forecasts.length,
    });
  } catch (error) {
    console.error("Failed to refresh data:", error);
    return NextResponse.json(
      { error: "Failed to refresh data" },
      { status: 500 }
    );
  }
}
