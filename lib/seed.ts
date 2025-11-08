import { prisma } from "./db";

export async function seedDatabase() {
  const regions = [
    { name: "Berlin City Center", lat: 52.52, lon: 13.405, currentScore: 65 },
    { name: "Munich Downtown", lat: 48.1351, lon: 11.582, currentScore: 72 },
    { name: "Hamburg Harbor", lat: 53.5511, lon: 9.9937, currentScore: 45 },
    { name: "Frankfurt Financial District", lat: 50.1109, lon: 8.6821, currentScore: 58 },
    { name: "Cologne Cathedral Area", lat: 50.9375, lon: 6.9603, currentScore: 38 },
    { name: "Stuttgart Center", lat: 48.7758, lon: 9.1829, currentScore: 52 },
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
