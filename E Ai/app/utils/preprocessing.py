import numpy as np

def preprocess_input(data: dict) -> np.ndarray:
    try:
        return np.array([
            float(data["area_size"]),
            float(data["soil_quality"]),
            float(data["distance_to_city"]),
            float(data["satellite_ndvi"]),
            float(data["market_growth_rate"]),
        ], dtype=np.float32)
    except KeyError as e:
        raise ValueError(f"Missing required input field: {str(e)}")
    except Exception as e:
        raise ValueError(f"Invalid input data: {str(e)}")
