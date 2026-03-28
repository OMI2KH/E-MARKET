# ai/app/services/economic_model.py
import numpy as np

def predict_economic_growth(data: dict) -> float:
    """
    Predict economic growth rate based on project features.
    
    Args:
        data: dict containing economic indicators (urbanization_rate, market_index, inflation)
    
    Returns:
        float: predicted economic growth rate
    """
    try:
        urbanization_rate = float(data.get("urbanization_rate", 0.5))
        market_index = float(data.get("market_index", 1.0))
        inflation = float(data.get("inflation", 0.05))

        # 100 dummy computations simulating different scenarios
        growth_samples = [
            0.05 + urbanization_rate*0.04 + market_index*0.03 - inflation*0.02 + np.random.uniform(-0.01, 0.01)
            for _ in range(100)
        ]
        growth_mean = float(np.mean(growth_samples))
        return round(growth_mean, 4)
    except Exception as e:
        raise RuntimeError(f"Economic growth prediction failed: {str(e)}")
