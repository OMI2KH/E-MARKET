from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import valuation

app = FastAPI(
    title="E–Land Valuation API",
    version="1.0",
    description="AI-powered land valuation service with blockchain and predictive analytics."
)

# CORS middleware for production
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Change to specific domains in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(valuation.router, prefix="/valuation", tags=["valuation"])

@app.get("/", tags=["health"])
def root():
    return {
        "status": "ok",
        "service": "E–Land Valuation API",
        "version": "1.0",
        "message": "E AI Valuation Service Running 🚀"
    }

