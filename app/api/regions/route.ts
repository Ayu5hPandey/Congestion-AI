import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const regions = await prisma.region.findMany({
      include: {
        forecasts: {
          where: {
            timestamp: {
              gte: new Date(Date.now() - 60 * 60 * 1000),
              lte: new Date(),
            },
          },
          orderBy: {
            timestamp: "desc",
          },
          take: 1,
        },
      },
    });

    const regionsWithScores = regions.map((region) => ({
      id: region.id,
      name: region.name,
      lat: region.lat,
      lon: region.lon,
      currentScore: region.forecasts[0]?.score || 0,
    }));

    return NextResponse.json(regionsWithScores);
  } catch (error) {
    console.error("Failed to fetch regions:", error);
    return NextResponse.json({ error: "Failed to fetch regions" }, { status: 500 });
  }
}
