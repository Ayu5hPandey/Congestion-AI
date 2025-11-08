import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST() {
  try {
    const regions = await prisma.region.findMany({
      include: {
        forecasts: {
          where: {
            timestamp: {
              gte: new Date(),
              lte: new Date(Date.now() + 24 * 60 * 60 * 1000),
            },
          },
          orderBy: {
            timestamp: "asc",
          },
        },
      },
    });

    const recommendations = [];

    for (const region of regions) {
      const highCongestionForecasts = region.forecasts.filter(
        (f) => f.score > 70
      );

      if (highCongestionForecasts.length > 0) {
        const peakForecast = highCongestionForecasts.reduce((max, f) =>
          f.score > max.score ? f : max
        );

        const peakTime = new Date(peakForecast.timestamp);
        const timeStr = peakTime.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        });

        recommendations.push({
          id: `rec-${region.id}-high`,
          title: `High Congestion Alert: ${region.name}`,
          description: `Severe traffic congestion expected in ${region.name} with a predicted score of ${peakForecast.score.toFixed(0)} at ${timeStr}.`,
          severity: "high" as const,
          region: region.name,
          timeframe: `Today at ${timeStr}`,
          action: `Recommend rerouting deliveries around ${region.name} or scheduling them 2-3 hours earlier/later. Consider alternative routes through adjacent regions with lower congestion scores.`,
        });
      }

      const mediumCongestionForecasts = region.forecasts.filter(
        (f) => f.score > 50 && f.score <= 70
      );

      if (
        mediumCongestionForecasts.length > 3 &&
        highCongestionForecasts.length === 0
      ) {
        recommendations.push({
          id: `rec-${region.id}-medium`,
          title: `Moderate Traffic Expected: ${region.name}`,
          description: `${region.name} will experience moderate congestion over the next 24 hours with sustained elevated traffic levels.`,
          severity: "medium" as const,
          region: region.name,
          timeframe: "Next 24 hours",
          action: `Plan routes with buffer time. Consider using real-time traffic updates for dynamic rerouting. Fleet managers should allow 15-20% additional travel time.`,
        });
      }
    }

    const lowCongestionRegions = regions.filter(
      (r) =>
        r.forecasts.length > 0 &&
        r.forecasts.every((f) => f.score <= 40)
    );

    if (lowCongestionRegions.length > 0) {
      const bestRegion = lowCongestionRegions[0];
      recommendations.push({
        id: `rec-optimal-${bestRegion.id}`,
        title: `Optimal Routing Through ${bestRegion.name}`,
        description: `${bestRegion.name} shows consistently low congestion scores, making it an ideal route for time-sensitive deliveries.`,
        severity: "low" as const,
        region: bestRegion.name,
        timeframe: "Next 24-48 hours",
        action: `Prioritize routes through ${bestRegion.name} for express deliveries and time-critical shipments. This region offers reliable transit times with minimal delays.`,
      });
    }

    return NextResponse.json(recommendations);
  } catch (error) {
    console.error("Failed to generate recommendations:", error);
    return NextResponse.json(
      { error: "Failed to generate recommendations" },
      { status: 500 }
    );
  }
}
