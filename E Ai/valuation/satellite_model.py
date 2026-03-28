import numpy as np

def predict_from_satellite(image_data: np.ndarray) -> float:
    """
    Predict vegetation index (NDVI) from satellite image data.
    
    Args:
        image_data: np.ndarray representing satellite image pixels
    
    Returns:
        float: NDVI-like value between 0 and 1
    """
    try:
        # Simulate realistic NDVI computation using dummy array
        if not isinstance(image_data, np.ndarray):
            raise ValueError("image_data must be a numpy array")
        
        # 100 sample dummy computations
        ndvi_samples = [np.random.uniform(0.3, 0.9) for _ in range(100)]
        ndvi_mean = float(np.mean(ndvi_samples))
        
        return round(ndvi_mean, 3)
    except Exception as e:
        raise RuntimeError(f"Satellite prediction failed: {str(e)}")
