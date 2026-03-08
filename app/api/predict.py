from fastapi import APIRouter, UploadFile, File, HTTPException, Form
from app.core import model_loader, solutions, chatbot
from app.schemas.schemas import PredictionResponse
import io
from typing import Optional

router = APIRouter()

@router.post("/predict", response_model=PredictionResponse)
async def predict_image(
    file: UploadFile = File(...),
    language: str = Form("en")
):
    # Validate file type
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File uploaded is not an image.")
    
    try:
        # Read image bytes
        contents = await file.read()
        
        # Get prediction from ML model
        class_name, confidence, all_preds = model_loader.predict(contents)
        
        # Get matching base solution from CSV
        solution_data = solutions.get_solution(class_name)
        
        # Call Gemini for reformulation and product suggestions
        simplified, products = chatbot.reformulate_diagnosis(
            class_name, 
            confidence, 
            solution_data["solution"],
            language
        )
        
        return {
            "class_name": class_name,
            "confidence": confidence,
            "status": solution_data["status"],
            "solution": solution_data["solution"],
            "severity": solution_data["severity"],
            "simplified_explanation": simplified,
            "recommended_products": products,
            "all_predictions": all_preds
        }
    except Exception as e:
        import traceback
        traceback.print_exc()
        print(f"❌ Prediction API Error: {e}")
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")
