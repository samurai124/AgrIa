from pydantic import BaseModel
from typing import List, Dict, Optional

class SolutionInfo(BaseModel):
    disease_class: str
    status: str
    solution: str
    severity: str

class PredictionDetail(BaseModel):
    class_name: str
    probability: float

class Product(BaseModel):
    name: str
    description: str
    image_url: str

class PredictionResponse(BaseModel):
    class_name: str
    confidence: float
    status: str
    solution: str
    severity: str
    simplified_explanation: Optional[str] = None
    recommended_products: List[Product] = []
    all_predictions: List[PredictionDetail]

class ChatMessage(BaseModel):
    role: str     # "user" or "model"
    content: str

class ChatRequest(BaseModel):
    message: str
    history: Optional[List[ChatMessage]] = []
    language: Optional[str] = "en" # Target language for response

class ChatResponse(BaseModel):
    response: str
