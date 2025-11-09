import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const types = ['accident', 'construction', 'congestion', 'event'] as const;
    const severities = ['low', 'medium', 'high'] as const;
    const locations = [
      'Connaught Place - Rajiv Chowk',
      'ITO - Ring Road Junction',
      'Kashmere Gate - ISBT Area',
      'Nehru Place - Outer Ring Road',
      'Dwarka Sector 21 - Metro Station',
      'Rohini Sector 18 - Outer Ring Road',
      'Saket - Mehrauli-Badarpur Road',
      'Lajpat Nagar - Ring Road',
    ];

    const descriptions = [
      'Vehicle breakdown causing traffic slowdown',
      'Road maintenance work in progress',
      'Heavy traffic due to peak hours',
      'Major event causing road closure',
      'Accident reported, please take alternate route',
      'Traffic signal malfunction',
      'Construction work, one lane closed',
      'VIP movement, expect delays',
    ];

    const numIncidents = Math.floor(Math.random() * 8) + 3;

    const incidents = Array.from({ length: numIncidents }, (_, i) => {
      const now = new Date();
      const minutesAgo = Math.floor(Math.random() * 120);
      const time = new Date(now.getTime() - minutesAgo * 60000);

      // Generate random coordinates around Delhi
      const lat = 28.6139 + (Math.random() - 0.5) * 0.1;
      const lng = 77.209 + (Math.random() - 0.5) * 0.1;

      return {
        id: `INC-${Date.now()}-${i}`,
        type: types[Math.floor(Math.random() * types.length)],
        location: locations[Math.floor(Math.random() * locations.length)],
        severity: severities[Math.floor(Math.random() * severities.length)],
        description: descriptions[Math.floor(Math.random() * descriptions.length)],
        time: `${minutesAgo} min ago`,
        lat,
        lng,
      };
    });

    return NextResponse.json(incidents);
  } catch (error) {
    console.error('Incidents API error:', error);
    return NextResponse.json({ error: 'Failed to fetch incidents' }, { status: 500 });
  }
}
