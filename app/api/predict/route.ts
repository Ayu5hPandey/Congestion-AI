import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST() {
  try {
    const regions = await prisma.region.findMany();
    const predictions = [];

    for (const region of regions) {
      const now = new Date();
      
      for (let i = 0; i < 24; i++) {
        const timestamp = new Date(now.getTime() + i * 60 * 60 * 1000);
        
        const hour = timestamp.getHours();
        const isRushHour = hour >= 7 && hour <= 9 || hour >= 17 && hour <= 19;
        const isWeekend = timestamp.getDay() === 0 || timestamp.getDay() === 6;
        
        let baseScore = 40;
        if (isRushHour && !isWeekend) baseScore += 30;
        if (isWeekend) baseScore -= 15;
        
        const weatherImpact = Math.random() * 20;
        const eventImpact = Math.random() * 15;
        const score = Math.max(0, Math.min(100, baseScore + weatherImpact + eventImpact));

        const factors = [
          { name: "Traffic Volume", impact: isRushHour ? 0.45 : 0.25 },
          { name: "Weather Conditions", impact: weatherImpact / 100 },
          { name: "Time of Day", impact: isRushHour ? 0.35 : 0.15 },
          { name: "Events", impact: eventImpact / 100 },
          { name: "Day of Week", impact: isWeekend ? 0.1 : 0.2 },
        ];

        predictions.push({
          regionId: region.id,
          timestamp,
          score,
          factors,
        });
      }
    }

    await prisma.forecast.createMany({
      data: predictions,
      skipDuplicates: true,
    });

    return NextResponse.json({
      message: "Predictions generated successfully",
      count: predictions.length,
    });
  } catch (error) {
    console.error("Failed to generate predictions:", error);
    return NextResponse.json(
      { error: "Failed to generate predictions" },
      { status: 500 }
    );
  }
}
