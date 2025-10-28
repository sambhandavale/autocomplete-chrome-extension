from fastapi import APIRouter, Query
from pydantic import BaseModel
from ..model import EmailNGramModel
from ..utils import clean_email_text_modern, smart_tokenize
import os

router = APIRouter()

# Load the model at startup
MODEL_PATH = os.path.join(os.path.dirname(__file__), "../models/finepersonas_email_model(n3).pkl")
model = EmailNGramModel.load(MODEL_PATH)

class PredictRequest(BaseModel):
    prefix: str
    top_k: int = 5

@router.post("/predict")
def predict_next_word(data: PredictRequest):
    cleaned = clean_email_text_modern(data.prefix)
    tokens = smart_tokenize(cleaned)
    if not tokens:
        return {"error": "No valid tokens found"}
    preds = model.predict_next(tokens, top_k=data.top_k)
    print(data.prefix)
    return {"prefix": data.prefix, "predictions": preds}
