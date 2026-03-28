from fastapi import APIRouter, HTTPException
from app.schemas.valuation import ValuationRequest, ValuationResponse
from app.services.valuation import predict_valuation

router = APIRouter()

@router.post("/", response_model=ValuationResponse, tags=["valuation"])
def get_valuation(data: ValuationRequest) -> ValuationResponse:
    try:
        prediction = predict_valuation(data.dict())
        return ValuationResponse(predicted_value=prediction)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Valuation prediction failed: {str(e)}")
