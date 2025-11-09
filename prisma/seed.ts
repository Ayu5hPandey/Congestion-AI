import { PrismaClient } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // 1. Seed Regions
  const regionsData = [
    { name: 'Delhi', lat: 28.6139, lon: 77.209 },
    { name: 'Mumbai', lat: 19.076, lon: 72.8777 },
    { name: 'Bangalore', lat: 12.9716, lon: 77.5946 },
    { name: 'Chennai', lat: 13.0827, lon: 80.2707 },
    { name: 'Kolkata', lat: 22.5726, lon: 88.3639 },
    { name: 'Hyderabad', lat: 17.385, lon: 78.4867 },
  ];

  const regions = [];
  for (const region of regionsData) {
    const created = await prisma.region.upsert({
      where: { name: region.name },
      update: {},
      create: {
        id: uuidv4(),
        name: region.name,
        lat: region.lat,
        lon: region.lon,
        updatedAt: new Date(),
      },
    });
    regions.push(created);
  }

  // 2. Seed Forecasts
  for (const region of regions) {
    for (let i = 0; i < 24; i++) {
      const timestamp = new Date();
      timestamp.setHours(i, 0, 0, 0);

      await prisma.forecast.create({
        data: {
          id: uuidv4(),
          regionId: region.id,
          timestamp,
          score: Math.round(40 + Math.sin(i / 4) * 20 + Math.random() * 10),
          factors: {
            trafficVolume: Math.round(500 + Math.random() * 300),
            incidents: Math.round(1 + Math.random() * 5),
          },
          createdAt: new Date(),
        },
      });
    }
  }

  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
