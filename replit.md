# CongestionAI - Project Documentation

## Overview
CongestionAI is a professional traffic congestion forecasting system built with Next.js 14, TypeScript, FastAPI (Python), and PostgreSQL. It provides AI-powered 72-hour traffic predictions with interactive visualizations and actionable recommendations.

## Recent Changes (November 8, 2025)
- Initial project setup with Next.js 14 App Router architecture
- Implemented Prisma database schema with Region, Forecast, and DataSource models
- Created all core pages: Landing, Dashboard, Forecast Details, Recommendations, Settings
- Built FastAPI Python microservice for ML model inference
- Developed interactive map visualization with react-leaflet
- Added time-series forecasting charts with Recharts
- Implemented comprehensive API routes for data management
- Created professional UI with TailwindCSS and custom animations
- Added database seeding with sample German city data
- Configured workflows for development and production

## Project Architecture

### Frontend Stack
- Next.js 14+ with App Router (TypeScript)
- TailwindCSS for styling
- react-leaflet for interactive maps
- Recharts for data visualization
- Client-side state management

### Backend Stack
- Next.js API Routes (TypeScript)
- Prisma ORM for database access
- PostgreSQL for data persistence
- FastAPI (Python) for ML predictions

### Key Features Implemented
1. **Interactive Dashboard** - Real-time heatmap with region statistics
2. **Forecast Visualization** - 72-hour predictions with factor breakdown
3. **AI Recommendations** - Smart routing and scheduling suggestions
4. **Data Source Monitoring** - API health tracking and status display
5. **Settings Management** - Configuration for API keys and schedules

## Database Schema

### Models
- **Region**: Geographic areas with lat/lon coordinates
- **Forecast**: Time-series predictions with scores and contributing factors
- **DataSource**: API integration health monitoring

### Sample Regions
- Berlin City Center
- Munich Downtown
- Hamburg Harbor
- Frankfurt Financial District
- Cologne Cathedral Area
- Stuttgart Center

## API Endpoints

### Next.js Routes
- `/api/regions` - Region list with current scores
- `/api/forecast` - Time-based forecasts
- `/api/predict` - Generate predictions
- `/api/recommendations` - AI-powered suggestions
- `/api/refresh` - Update all data
- `/api/data-sources` - Integration status

### Python ML Service (Port 8000)
- `/predict` - ML model inference
- `/train` - Model training simulation
- `/model/status` - Model information

## Development Workflow

### Running the Application
1. Start Next.js: `npm run dev` (port 5000)
2. Start Python service: `cd model && python main.py` (port 8000)
3. Access at: `http://localhost:5000`

### Database Management
- Migrations: `npx prisma migrate dev`
- Seed data: `npm run db:seed`
- Studio: `npx prisma studio`

## Environment Variables
- `DATABASE_URL` - PostgreSQL connection
- `OPENWEATHER_API_KEY` - Weather data (optional)
- `TOMTOM_API_KEY` - Traffic data (optional)
- `PYTHON_SERVICE_URL` - ML service endpoint
- `SESSION_SECRET` - Session security

## User Preferences
- Professional, production-ready code quality
- Clean, modern UI with smooth animations
- Real data integration over mocks
- Comprehensive error handling
- TypeScript strict mode
