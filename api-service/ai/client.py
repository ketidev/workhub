from openai import OpenAI
from pydantic_ai.models.openai import OpenAIResponsesModel
from pydantic_ai.providers.openai import OpenAIProvider

from ai.config import settings


openai_client = OpenAI(
    api_key=settings.OPENAI_API_KEY
)

openai_model = OpenAIResponsesModel(
    "gpt-4o-mini",
    provider=OpenAIProvider(
        api_key=settings.OPENAI_API_KEY
    )
)