from fastapi import FastAPI, APIRouter, HTTPException
from fastapi.responses import StreamingResponse, FileResponse
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, EmailStr
from openai import AsyncOpenAI
from dotenv import load_dotenv
from datetime import datetime, timezone
from pathlib import Path
from typing import Optional
import logging
import os
import uuid

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

client = AsyncIOMotorClient(os.environ["MONGO_URL"])
db = client[os.environ["DB_NAME"]]

GROQ_API_KEY = os.environ.get("GROQ_API_KEY")
MODEL = "openai/gpt-oss-20b"
llm = AsyncOpenAI(
    api_key=GROQ_API_KEY, base_url="https://api.groq.com/openai/v1"
) if GROQ_API_KEY else None

app = FastAPI(title="AUM Sol Corp API")
api_router = APIRouter(prefix="/api")


def now_iso():
    return datetime.now(timezone.utc).isoformat()


class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = ""
    company: Optional[str] = ""
    message: str


class DemoCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = ""
    company: Optional[str] = ""
    product: Optional[str] = "General"
    message: Optional[str] = ""


class NewsletterCreate(BaseModel):
    email: EmailStr


class ChatRequest(BaseModel):
    session_id: str
    message: str


SYSTEM_PROMPT = (
    "You are 'Aumi', the friendly AI assistant for AUM Sol Corp, 'A Unite for Multiple Solutions', "
    "a premium fintech and IT company founded by Hariharasubramanian R. "
    "Flagship products: "
    "1) AUM Unified ATM: cardless, cloud-based, secure cash withdrawal ATMs. "
    "2) AUM AI: a prompt-to-production platform that turns ideas into deployed software. "
    "3) AUM PMS: property management (customers, properties, lease, maintenance, invoices, reports). "
    "4) AUM CRM: sales automation (lead, opportunity, proposal, closed won). "
    "5) AUM Pay: unified QR / UPI payments. "
    "6) AUM GlobalTax: AI-powered global tax intelligence. "
    "Services: BFSI operations, IT services, software development, cloud, AI automation, digital transformation. "
    "Contact: phone 9952842808, email r.hari@aumsolcorp.com. "
    "Be concise, warm and professional. Encourage users to 'Request a Demo'. "
    "Keep answers under 120 words unless asked for detail."
)


async def save(collection, data):
    doc = {"id": str(uuid.uuid4()), **data, "created_at": now_iso()}
    await db[collection].insert_one(dict(doc))
    return doc


@api_router.get("/")
async def root():
    return {"message": "AUM Sol Corp API is running"}


@api_router.post("/contact")
async def create_contact(payload: ContactCreate):
    return await save("contacts", payload.model_dump())


@api_router.post("/demo-request")
async def create_demo(payload: DemoCreate):
    return await save("demo_requests", payload.model_dump())


@api_router.post("/newsletter")
async def subscribe_newsletter(payload: NewsletterCreate):
    if await db.newsletter.find_one({"email": payload.email}):
        return {"status": "already_subscribed"}
    await save("newsletter", {"email": payload.email})
    return {"status": "subscribed"}


@api_router.post("/chat")
async def chat(payload: ChatRequest):
    if not llm:
        raise HTTPException(status_code=500, detail="LLM key not configured")

    history = await db.chat_messages.find(
        {"session_id": payload.session_id}, {"_id": 0, "role": 1, "content": 1}
    ).sort("created_at", -1).to_list(10)
    history.reverse()

    await save("chat_messages", {
        "session_id": payload.session_id, "role": "user", "content": payload.message
    })

    messages = [
        {"role": "system", "content": SYSTEM_PROMPT},
        *history,
        {"role": "user", "content": payload.message},
    ]

    async def generate():
        full = ""
        try:
            stream = await llm.chat.completions.create(
                model=MODEL, messages=messages, stream=True
            )
            async for chunk in stream:
                delta = chunk.choices[0].delta.content if chunk.choices else None
                if delta:
                    full += delta
                    yield delta
        except Exception:
            logger.exception("Chat failed")
            yield "Sorry, I ran into an issue. Please contact r.hari@aumsolcorp.com."
        if full:
            await save("chat_messages", {
                "session_id": payload.session_id, "role": "assistant", "content": full
            })

    return StreamingResponse(generate(), media_type="text/plain")


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serves the React build (only exists after deployment)
DIST = (ROOT_DIR / "static").resolve()

if DIST.is_dir():
    @app.get("/{path:path}")
    def spa(path: str):
        file = (DIST / path).resolve()
        if file.is_file() and file.is_relative_to(DIST):
            return FileResponse(file)
        return FileResponse(DIST / "index.html")


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()