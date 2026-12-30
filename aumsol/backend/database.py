
import os
from pathlib import Path
from dotenv import load_dotenv
from pymongo import MongoClient


# Find .env in the same folder as database.py
BASE_DIR = Path(__file__).resolve().parent
ENV_FILE = BASE_DIR / ".env"

print("ENV file location:", ENV_FILE)
print("ENV file exists:", ENV_FILE.exists())

load_dotenv(dotenv_path=ENV_FILE)

MONGO_URL = os.getenv("MONGO_URL")
DB_NAME = os.getenv("DB_NAME")

# Check environment variables
print("MongoDB URL loaded:", bool(MONGO_URL))
print("Database name loaded:", DB_NAME)

if not MONGO_URL:
    raise ValueError("MONGO_URL missing. Check your .env file")

if not DB_NAME:
    raise ValueError("DB_NAME missing. Check your .env file")

# MongoDB connection
client = MongoClient(
    MONGO_URL,
    serverSelectionTimeoutMS=5000
)

db = client[DB_NAME]


def test_connection():
    try:
        client.admin.command("ping")
        print("MongoDB Connected Successfully!")
        return True
    except Exception as e:
        print("MongoDB Connection Failed:", e)
        return False
