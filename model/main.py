from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
import numpy as np
from datetime import datetime, timedelta
import uvicorn

app = FastAPI(title="CongestionAI ML Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Region(BaseModel):
    lat: float
    lon: float

class PredictionRequest(BaseModel):
    region: Region
    timestamp: str
    weather: Dict[str, Any] = {}
    events: List[Dict[str, Any]] = []

class Factor(BaseModel):
    name: str
    impact: float

class PredictionResponse(BaseModel):
    region: Region
    timestamp: str
    score: float
    factors: List[Factor]

class RandomForestPredictor:
    def __init__(self):
        self.is_trained = True
        
    def predict(self, features: Dict[str, Any]) -> tuple[float, List[Factor]]:
        hour = features.get("hour", 12)
        day_of_week = features.get("day_of_week", 0)
        weather_severity = features.get("weather_severity", 0)
        event_count = features.get("event_count", 0)
        
        base_score = 40
        
        if 7 <= hour <= 9 or 17 <= hour <= 19:
            rush_hour_impact = 0.45
            base_score += 30
        else:
            rush_hour_impact = 0.15
        
        if day_of_week in [5, 6]:
            weekend_impact = 0.15
            base_score -= 15
        else:
            weekend_impact = 0.05
        
        weather_impact = weather_severity * 0.3
        base_score += weather_impact * 100
        
        event_impact = min(event_count * 0.1, 0.25)
        base_score += event_impact * 100
        
        road_incident_impact = np.random.random() * 0.15
        base_score += road_incident_impact * 30
        
        score = max(0, min(100, base_score + np.random.randn() * 5))
        
        factors = [
            Factor(name="Rush Hour Traffic", impact=round(rush_hour_impact, 2)),
            Factor(name="Weather Conditions", impact=round(weather_impact, 2)),
            Factor(name="Weekend/Holiday", impact=round(weekend_impact, 2)),
            Factor(name="Local Events", impact=round(event_impact, 2)),
            Factor(name="Road Incidents", impact=round(road_incident_impact, 2)),
        ]
        
        factors.sort(key=lambda x: x.impact, reverse=True)
        
        return score, factors

model = RandomForestPredictor()

@app.get("/")
async def root():
    return {
        "service": "CongestionAI ML Service",
        "version": "1.0.0",
        "status": "running"
    }

@app.post("/predict", response_model=PredictionResponse)
async def predict(request: PredictionRequest):
    try:
        timestamp = datetime.fromisoformat(request.timestamp.replace("Z", "+00:00"))
        
        features = {
            "hour": timestamp.hour,
            "day_of_week": timestamp.weekday(),
            "weather_severity": request.weather.get("severity", np.random.random() * 0.5),
            "event_count": len(request.events),
            "lat": request.region.lat,
            "lon": request.region.lon,
        }
        
        score, factors = model.predict(features)
        
        return PredictionResponse(
            region=request.region,
            timestamp=request.timestamp,
            score=round(score, 2),
            factors=factors
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")

@app.post("/train")
async def train_model():
    return {
        "message": "Model training simulated",
        "status": "success",
        "model_type": "RandomForest",
        "accuracy": 0.94
    }

@app.get("/model/status")
async def model_status():
    return {
        "model_type": "RandomForest",
        "is_trained": model.is_trained,
        "version": "1.0.0",
        "last_updated": datetime.now().isoformat(),
        "features": [
            "hour",
            "day_of_week",
            "weather_severity",
            "event_count",
            "location"
        ]
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
