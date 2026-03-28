from pydantic import BaseModel, Field

class ValuationRequest(BaseModel):
    location: str = Field(..., example="Addis Ababa")
    area_size: float = Field(..., gt=0, example=250.5, description="Land area size in square meters")
    soil_quality: float = Field(..., ge=0, le=1, example=0.8, description="Soil quality index (0-1)")
    distance_to_city: float = Field(..., ge=0, example=15.2, description="Distance to nearest city in km")
    satellite_ndvi: float = Field(..., ge=-1, le=1, example=0.45, description="Vegetation index (-1 to 1)")
    market_growth_rate: float = Field(..., ge=-1, le=1, example=0.07, description="Annual market growth rate")

class ValuationResponse(BaseModel):
    predicted_value: float = Field(..., ge=0, example=150000.0, description="Predicted land value in local currency")
