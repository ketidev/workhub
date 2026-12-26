# ai/client.py იქნება ფაილი, რომელიც შექმნის OpenAI-სთან კავშირის ობიექტს.

from openai import OpenAI

from ai.config import settings

client = OpenAI(
    api_key=settings.OPENAI_API_KEY
)