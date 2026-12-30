
import logging
from datetime import datetime, timezone
from typing import Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pymongo.errors import PyMongoError

from database import db, test_connection
import chat


# --------------------------------------------------
# FastAPI Application
# --------------------------------------------------

app = FastAPI(title="AUM Sol Corp API")


# --------------------------------------------------
# CORS Configuration
# --------------------------------------------------

origins = [
    "https://aumsol-tech-1.onrender.com",
    "https://www.aumsolcorp.com",
    "https://aumsolcorp.com",
    "http://localhost:3000",
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# --------------------------------------------------
# MongoDB Collections
# --------------------------------------------------

contacts_collection = db["Contacts"]
demo_collection = db["demo_requests"]
chat_collection = db["chat_messages"]

# --------------------------------------------------
# Request Models
# --------------------------------------------------

class ContactRequest(BaseModel):
    name: str
    email: str
    phone: Optional[str] = ""
    company: Optional[str] = ""
    message: str


class DemoRequest(BaseModel):
    name: str
    email: str
    phone: Optional[str] = ""
    company: Optional[str] = ""
    product: str = "General"
    message: Optional[str] = ""


# --------------------------------------------------
# Home API
# --------------------------------------------------

@app.get("/")
async def home():
    return {
        "status": "success",
        "message": "AUM Sol Corp Backend is running"
    }


# --------------------------------------------------
# MongoDB Test API
# --------------------------------------------------

@app.get("/test-db")
async def test_db():
    if test_connection():
        return {
            "status": "success",
            "message": "MongoDB connected successfully"
        }

    raise HTTPException(
        status_code=500,
        detail="MongoDB connection failed"
    )


# --------------------------------------------------
# Contact Us API
# --------------------------------------------------

@app.post("/api/contact")
def create_contact(contact: ContactRequest):

    try:
        contact_data = contact.model_dump()

        contact_data["created_at"] = datetime.now(timezone.utc)

        result = contacts_collection.insert_one(contact_data)

        return {
            "status": "success",
            "message": "Contact submitted successfully",
            "id": str(result.inserted_id)
        }

    except PyMongoError:
        logging.exception("Contact submission failed")

        raise HTTPException(
            status_code=500,
            detail="Unable to save contact details"
        )


# --------------------------------------------------
# Demo Request API
# --------------------------------------------------

@app.post("/api/demo-request")
def create_demo_request(demo: DemoRequest):

    try:
        demo_data = demo.model_dump()

        demo_data["created_at"] = datetime.now(timezone.utc)

        result = demo_collection.insert_one(demo_data)

        return {
            "status": "success",
            "message": "Demo request submitted successfully",
            "id": str(result.inserted_id)
        }

    except PyMongoError:
        logging.exception("Demo request submission failed")

        raise HTTPException(
            status_code=500,
            detail="Unable to save demo request"
        )


# --------------------------------------------------
# Existing AUMI Chatbot API
# --------------------------------------------------

app.include_router(chat.router)
