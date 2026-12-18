import os
from pathlib import Path

import psycopg
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parents[2]

load_dotenv(BASE_DIR / ".env")

DATABASE_URL = os.getenv("DATABASE_URL")


def get_connection():
    try:
        connection = psycopg.connect(DATABASE_URL)
        print("Database connected successfully!")
        return connection

    except Exception as error:
        print(f"Database connection error: {error}")
        raise