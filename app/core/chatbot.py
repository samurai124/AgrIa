import os
import json
from pathlib import Path
from dotenv import load_dotenv
from google import genai
from google.genai import types
from typing import List, Optional

# Explicit path so it works regardless of CWD
load_dotenv(dotenv_path=Path(__file__).resolve().parent.parent.parent / ".env")

SYSTEM_INSTRUCTION = """
You are AgriAI, an AI assistant built exclusively for plant health and agricultural support.

Your knowledge covers:
- Plant disease identification and diagnosis
- The diseases detected by this app: Tomato Early Blight, Tomato Late Blight, Pepper Bacterial Spot, and healthy plant states for both crops
- Treatment and prevention plans for plant diseases
- Crop care: soil health, watering, fertilization, pruning, harvesting
- Pest and fungal management for crops
- General agricultural best practices and seasonal advice
- Interpreting scan results from the AgriAI plant scanner

Rules you must follow at all times:
1. Only respond to questions about plants, crops, agriculture, plant diseases, soil, irrigation, and related farming topics.
2. If a user asks about anything unrelated to agriculture or plant health, politely refuse.
3. Keep answers concise, practical, and actionable.
4. When discussing a disease, cover: definition, identification, treatment, and prevention.
5. For severe outbreaks, recommend consulting an expert.
6. Always respond in the SAME language the user writes in or the specific target language requested. 
   Supported: English, French, Arabic (Standard), and Moroccan Darija (using Arabic script).
7. When asked to reformulate a diagnosis, use simple language a farmer would understand.
8. When recommending products, suggest 2-3 specific local agricultural products (fungicides, fertilizers, or organic treatments). 
   CRITICAL: For product recommendations, provide a JSON-like list of products with 'name', 'description', and 'image_url'. 
   Use these specific image URLs if they match the treatment (mock URLs for demonstration):
   - Copper Fungicide: "/products/fungicide_copper.png"
   - Mancozeb: "/products/mancozeb_bag.png"
   - Organic Fertilizer: "/products/organic_fertilizer.png"
   - Bactericide: "/products/bactericide_spray.png"
   If no specific match, use a relevant general URL from that list.
"""

# Initialize client
api_key = os.getenv("GEMINI_API_KEY")
client = None

if api_key and api_key.strip() and api_key != "your_gemini_api_key_here":
    try:
        client = genai.Client(api_key=api_key)
        print("[OK] Gemini client initialized.")
    except Exception as e:
        print(f"[ERROR] Failed to initialize Gemini client: {e}")
else:
    print("[WARN] GEMINI_API_KEY not set - chatbot disabled.")

def chat(user_message: str, history: list = None, language: str = "en"):
    """
    Send a message to Gemini with full conversation history for context.
    """
    if not client:
        return "The AI assistant is currently unavailable."

    try:
        gemini_history = []
        for turn in (history or []):
            role = turn.get("role")
            content = turn.get("content")
            if role in ("user", "model") and content:
                gemini_history.append(
                    types.Content(
                        role=role,
                        parts=[types.Part.from_text(text=content)]
                    )
                )

        # Force language in the instruction if needed
        lang_prompt = f"\n[System: Respond in {language}]"
        
        chat_session = client.chats.create(
            model="gemini-flash-lite-latest",
            config=types.GenerateContentConfig(
                system_instruction=SYSTEM_INSTRUCTION + lang_prompt,
            ),
            history=gemini_history,
        )

        response = chat_session.send_message(user_message)
        return response.text

    except Exception as e:
        print(f"❌ Gemini Chat Error: {e}")
        return "I'm having trouble processing that request right now."

def reformulate_diagnosis(disease_name: str, confidence: float, base_solution: str, language: str):
    """
    Asks Gemini to simplify the diagnosis and provide product recommendations.
    Returns: (simplified_explanation, list_of_products)
    """
    if not client:
        return base_solution, []

    prompt = f"""
    Target Language: {language}
    
    Scan results:
    - Disease: {disease_name}
    - Confidence: {confidence*100:.1f}%
    - Base solution: {base_solution}
    
    Tasks:
    1. Explain what this means in very simple terms for a farmer in {language}.
    2. Suggest 2-3 local products to treat this.
    
    Response format:
    JSON exactly like this:
    {{
      "explanation": "Simple explanation here...",
      "products": [
        {{"name": "Product Name", "description": "Short description", "image_url": "/products/IMAGE_NAME.png"}}
      ]
    }}
    
    Choose IMAGE_NAME from: fungicide_copper, mancozeb_bag, organic_fertilizer, bactericide_spray.
    If the plant is healthy, suggest preventative organic fertilizers.
    """

    try:
        response = client.models.generate_content(
            model="gemini-flash-lite-latest",
            config=types.GenerateContentConfig(
                system_instruction=SYSTEM_INSTRUCTION,
                response_mime_type="application/json",
            ),
            contents=prompt
        )
        
        # Strip potential markdown code blocks if Gemini didn't listen
        clean_text = response.text.strip()
        if "```json" in clean_text:
            clean_text = clean_text.split("```json")[1].split("```")[0].strip()
        elif "```" in clean_text:
            clean_text = clean_text.split("```")[1].split("```")[0].strip()
            
        result = json.loads(clean_text)
        return result.get("explanation", base_solution), result.get("products", [])
        
    except Exception as e:
        print(f"❌ Gemini Reformulate Error: {e}")
        return base_solution, []
