import { prisma } from "./db";

export async function seedDatabase() {
  const regions = [
    { name: "Connaught Place", lat: 28.6315, lon: 77.2167, currentScore: 75 },
    { name: "Karol Bagh", lat: 28.6519, lon: 77.1904, currentScore: 82 },
    { name: "Rohini Sector 18", lat: 28.7456, lon: 77.0682, currentScore: 65 },
    { name: "Nehru Place", lat: 28.5494, lon: 77.2501, currentScore: 78 },
    { name: "Dwarka Sector 21", lat: 28.5520, lon: 77.0580, currentScore: 58 },
    { name: "Kashmere Gate", lat: 28.6672, lon: 77.2284, currentScore: 72 },
    { name: "Saket", lat: 28.5244, lon: 77.2066, currentScore: 68 },
    { name: "Lajpat Nagar", lat: 28.5677, lon: 77.2430, currentScore: 71 },
  ];

  for (const region of regions) {
    const existingRegion = await prisma.region.findFirst({
      where: { name: region.name },
    });

    if (!existingRegion) {
      const created = await prisma.region.create({
        data: {
          name: region.name,
          lat: region.lat,
          lon: region.lon,
        },
      });

      const now = new Date();
      const forecasts = [];
      
      for (let i = 0; i < 72; i++) {
        const timestamp = new Date(now.getTime() + i * 60 * 60 * 1000);
        const baseScore = region.currentScore;
        const variation = Math.sin(i / 6) * 20 + Math.random() * 10;
        const score = Math.max(0, Math.min(100, baseScore + variation));

        forecasts.push({
          regionId: created.id,
          timestamp,
          score,
          factors: [
            { name: "Traffic Volume", impact: 0.35 + Math.random() * 0.15 },
            { name: "Weather Conditions", impact: 0.20 + Math.random() * 0.10 },
            { name: "Time of Day", impact: 0.25 + Math.random() * 0.10 },
            { name: "Events", impact: 0.10 + Math.random() * 0.05 },
            { name: "Road Construction", impact: 0.10 + Math.random() * 0.05 },
          ],
        });
      }

      await prisma.forecast.createMany({ data: forecasts });
    }
  }

  const dataSources = [
    { name: "OpenWeatherMap", type: "Weather API", status: "active" },
    { name: "TomTom Traffic", type: "Traffic API", status: "active" },
    { name: "OpenStreetMap", type: "Map Data", status: "active" },
    { name: "Event Calendar", type: "Events API", status: "active" },
    { name: "ML Model Service", type: "Prediction Engine", status: "active" },
  ];

  for (const source of dataSources) {
    const exists = await prisma.dataSource.findFirst({
      where: { name: source.name },
    });

    if (!exists) {
      await prisma.dataSource.create({
        data: {
          ...source,
          lastFetched: new Date(),
        },
      });
    }
  }

  console.log("Database seeded successfully!");
}
