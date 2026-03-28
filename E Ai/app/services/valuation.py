import os
import pickle
import numpy as np
from app.utils.preprocessing import preprocess_input

MODEL_PATH = os.path.join(os.path.dirname(__file__), "..", "models", "valuation_model.pkl")

# Load model once at startup
try:
    with open(MODEL_PATH, "rb") as f:
        model = pickle.load(f)
except FileNotFoundError:
    raise RuntimeError(f"Model file not found at {MODEL_PATH}")
except Exception as e:
    raise RuntimeError(f"Failed to load valuation model: {str(e)}")

def predict_valuation(data: dict) -> float:
    try:
        X = preprocess_input(data)
        prediction = model.predict(np.array([X]))
        return round(float(prediction[0]), 2)
    except Exception as e:
        raise RuntimeError(f"Prediction failed: {str(e)}")
