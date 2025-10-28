from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routes import predict

app = FastAPI(
    title="Email Autocomplete API",
    description="N-gram based email next-word prediction",
    version="1.0.0"
)

# ✅ Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],          # or list your extension id / deployed site
    allow_credentials=True,
    allow_methods=["*"],          # <-- important to allow OPTIONS
    allow_headers=["*"],
)

# Register routes
app.include_router(predict.router, prefix="/api")

@app.get("/")
def root():
    return {"message": "🚀 Email Autocomplete API running!"}
