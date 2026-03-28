from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class ValuationRequest(BaseModel):
    location: str
    areaSize: float

@app.post("/valuation/")
def get_valuation(req: ValuationRequest):
    # Dummy AI valuation logic
    base_price = 50
    value = base_price * req.areaSize
    return {"location": req.location, "areaSize": req.areaSize, "estimatedValue": value}
