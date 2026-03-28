from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.services.economic_model import predict_economic_growth

app = FastAPI(
    title="E–Economic Forecast API",
    version="1.0",
    description="Economic growth prediction microservice for infrastructure projects"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Replace with your frontend domains in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/forecast", tags=["forecast"])
def forecast(urbanization_rate: float = 0.5, market_index: float = 1.0, inflation: float = 0.05):
    """
    Predict economic growth rate based on inputs.
    """
    try:
        predicted_growth = predict_economic_growth({
            "urbanization_rate": urbanization_rate,
            "market_index": market_index,
            "inflation": inflation
        })
        return {"predicted_growth": predicted_growth}
    except Exception as e:
        return {"error": str(e)}
