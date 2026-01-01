from pydantic import BaseModel
from typing import List, Any


class PredictionItem(BaseModel):
    # flexible schema since input can vary; include churn_prediction in output
    __root__: dict


class PredictionResponse(BaseModel):
    predictions: List[Any]
