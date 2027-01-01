
import logging
import os

from dotenv import load_dotenv
from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from groq import AsyncGroq
from pydantic import BaseModel

# Load environment variables
load_dotenv()

# API Router
router = APIRouter(prefix="/api", tags=["AUMI Chatbot"])

# Groq API Configuration
GROQ_API_KEY = os.getenv("GROQ_API_KEY")

if not GROQ_API_KEY:
    logging.warning("GROQ_API_KEY is not configured")

client = AsyncGroq(api_key=GROQ_API_KEY) if GROQ_API_KEY else None

# Chat history
history = {}

# System Prompt
SYSTEM = """
You are Aumi, the AI assistant for AUM Sol Corp.

Answer visitors briefly, politely, and professionally.

For demo requests, ask visitors to email:
hari.r@aumsolcorp.com

Do not invent products, services, or prices.

Provide helpful information about AUM Sol Corp.
"""

# Request Model
class ChatIn(BaseModel):
    session_id: str
    message: str


# Chat API
@router.post("/chat")
async def chat(body: ChatIn):

    if not client:
        raise HTTPException(
            status_code=500,
            detail="Groq API key is not configured"
        )

    past = history.get(body.session_id, [])

    user = {
        "role": "user",
        "content": body.message
    }

    async def reply():

        answer = ""

        try:
            stream = await client.chat.completions.create(
                model="openai/gpt-oss-20b",
                messages=[
                    {"role": "system", "content": SYSTEM},
                    *past,
                    user
                ],
                reasoning_effort="low",
                stream=True,
            )

            async for chunk in stream:

                text = (
                    chunk.choices[0].delta.content or ""
                ) if chunk.choices else ""

                if text:
                    answer += text
                    yield text

            history[body.session_id] = [
                *past,
                user,
                {"role": "assistant", "content": answer}
            ][-10:]

        except Exception:
            logging.exception("AUMI Chat API failed")

            yield (
                "Sorry, I'm busy right now. "
                "Please email r.hari@aumsolcorp.com."
            )

    return StreamingResponse(
        reply(),
        media_type="text/plain"
    )
