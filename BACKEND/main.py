from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# ✅ CORS FIX (IMPORTANT)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

interactions = []

class Interaction(BaseModel):
    doctor: str
    summary: str
    action: str

@app.get("/")
def home():
    return {"message": "Backend Running"}

@app.post("/log")
def log_interaction(data: Interaction):
    interactions.append(data)
    return {"msg": "Saved"}

@app.get("/history")
def history():
    return interactions
@app.post("/ai")
def ai_response(data: Interaction):
    response = f"Doctor {data.doctor} should be followed up based on summary: {data.summary}"
    return {"ai_message": response}
class RequestData(BaseModel):
    doctor: str
    summary: str


@app.post("/ai")
def ai_suggestion(data: RequestData):
    text = data.summary.lower()

    if "fever" in text:
        suggestion = "Paracetamol + rest recommended."
    elif "pain" in text:
        suggestion = "Pain reliever suggested, monitor condition."
    elif "cough" in text:
        suggestion = "Syrup + warm water recommended."
    else:
        suggestion = "General check-up recommended."

    return {"suggestion": suggestion}