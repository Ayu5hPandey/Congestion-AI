import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const regionId = searchParams.get("regionId");
    const start = searchParams.get("start");
    const end = searchParams.get("end");

    if (!regionId) {
      return NextResponse.json(
        { error: "regionId is required" },
        { status: 400 }
      );
    }

    const forecasts = await prisma.forecast.findMany({
      where: {
        regionId,
        ...(start && end
          ? {
              timestamp: {
                gte: new Date(start),
                lte: new Date(end),
              },
            }
          : {}),
      },
      orderBy: {
        timestamp: "asc",
      },
    });

    return NextResponse.json(forecasts);
  } catch (error) {
    console.error("Failed to fetch forecasts:", error);
    return NextResponse.json(
      { error: "Failed to fetch forecasts" },
      { status: 500 }
    );
  }
}
