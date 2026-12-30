import os
from datetime import datetime, timezone

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from database import db, test_connection  # database.py loads .env

app = FastAPI(title="AUM Sol Corp AI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://aumsolcorp.com",
        "https://www.aumsolcorp.com",
    ],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "AUM Sol Corp AI Backend Running"}


@app.get("/test-db")
def test_db():
    if not test_connection():
        raise HTTPException(status_code=503, detail="MongoDB Connection Failed")
    return {"status": "success", "message": "MongoDB Connected"}


@app.post("/api/demo-request")
def create_demo_request(data: dict):
    if not data:
        raise HTTPException(status_code=400, detail="Form is empty")

    result = db.demo_requests.insert_one(
        {**data, "created_at": datetime.now(timezone.utc)}
    )
    return {"status": "success", "id": str(result.inserted_id)}