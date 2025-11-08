import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const dataSources = await prisma.dataSource.findMany({
      orderBy: {
        name: "asc",
      },
    });

    return NextResponse.json(dataSources);
  } catch (error) {
    console.error("Failed to fetch data sources:", error);
    return NextResponse.json(
      { error: "Failed to fetch data sources" },
      { status: 500 }
    );
  }
}
