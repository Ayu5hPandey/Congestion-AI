# CongestionAI - Traffic Forecasting System

An AI-powered traffic congestion forecasting platform that predicts traffic patterns up to 72 hours in advance using machine learning, real-time data integration, and interactive visualizations.

## Features

- **Real-Time Dashboard** with interactive heatmaps showing congestion levels across regions
- **72-Hour Forecasts** with ML-powered predictions and time-series visualizations
- **Smart Recommendations** providing actionable insights for fleet optimization
- **Multi-Source Data Integration** combining traffic, weather, events, and historical patterns
- **Professional UI** built with Next.js, TailwindCSS, and responsive design
- **FastAPI ML Service** for advanced prediction model inference

## Tech Stack

### Frontend
- Next.js 14+ (App Router)
- React + TypeScript
- TailwindCSS
- react-leaflet (interactive maps)
- Recharts (data visualization)

### Backend
- Next.js API Routes
- Prisma ORM
- PostgreSQL Database
- FastAPI (Python ML service)

### Machine Learning
- RandomForest prediction model
- Feature engineering (time, weather, events)
- Factor attribution and explainability

## Quick Start

### Prerequisites
- Node.js 20+
- Python 3.11+
- PostgreSQL database

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Set up environment variables:**
```bash
cp .env.example .env
```

Edit `.env` with your database URL and API keys.

3. **Run database migrations:**
```bash
npx prisma migrate dev
```

4. **Seed the database:**
```bash
npx prisma db seed
```

5. **Start the Next.js development server:**
```bash
npm run dev
```

6. **Start the Python ML service (in a new terminal):**
```bash
cd model
pip install -r requirements.txt
python main.py
```

The application will be available at `http://localhost:5000`
The ML service API will be available at `http://localhost:8000`

## Project Structure

```
/
├── app/                      # Next.js app directory
│   ├── page.tsx             # Landing page
│   ├── dashboard/           # Dashboard with heatmap
│   ├── forecast/            # Forecast detail pages
│   ├── recommendations/     # AI recommendations
│   ├── settings/            # Settings & data sources
│   └── api/                 # API routes
├── components/              # React components
├── lib/                     # Utilities and database
├── model/                   # Python FastAPI ML service
├── prisma/                  # Database schema
└── public/                  # Static assets
```

## API Endpoints

### Next.js API Routes
- `GET /api/regions` - Get all regions with current scores
- `GET /api/forecast` - Get forecasts for a region
- `POST /api/predict` - Generate new predictions
- `POST /api/recommendations` - Get AI recommendations
- `POST /api/refresh` - Refresh all data
- `GET /api/data-sources` - Get data source health

### Python ML Service
- `POST /predict` - Generate congestion prediction
- `POST /train` - Train/retrain the model
- `GET /model/status` - Get model status and info

## Database Schema

### Region
- `id` - Unique identifier
- `name` - Region name
- `lat` - Latitude
- `lon` - Longitude

### Forecast
- `id` - Unique identifier
- `regionId` - Reference to region
- `timestamp` - Forecast timestamp
- `score` - Congestion score (0-100)
- `factors` - Contributing factors (JSON)

### DataSource
- `id` - Unique identifier
- `name` - Source name
- `type` - Source type
- `lastFetched` - Last update timestamp
- `status` - Current status

## Contributing Factors

The prediction model considers:
- **Traffic Volume** - Current and historical traffic patterns
- **Weather Conditions** - Rain, visibility, temperature
- **Time of Day** - Rush hours, off-peak periods
- **Day of Week** - Weekday vs. weekend patterns
- **Events** - Concerts, sports, conferences
- **Road Incidents** - Accidents, construction

## Development

### Database Commands
```bash
# Create migration
npx prisma migrate dev --name migration_name

# Reset database
npx prisma migrate reset

# Open Prisma Studio
npx prisma studio
```

### Build for Production
```bash
npm run build
npm start
```

## License

MIT License - feel free to use this project for your own purposes.

## Support

For issues or questions, please open an issue on the repository.
