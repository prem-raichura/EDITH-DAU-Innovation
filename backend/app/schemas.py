from pydantic import BaseModel

class PredictionResponse(BaseModel):
    disease: str
    prediction: str
    pneumonia_probability: float
    confidence: float
    risk_level: str
