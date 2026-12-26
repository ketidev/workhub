from pydantic_ai import Agent
from pydantic_ai.models.openai import OpenAIResponsesModel
from pydantic_ai.providers.openai import OpenAIProvider

from ai.config import settings


model = OpenAIResponsesModel(
    "gpt-4o-mini",
    provider=OpenAIProvider(
        api_key=settings.OPENAI_API_KEY
    )
)


agent = Agent(
    model=model,
    instructions="""
    You are an AI Support Agent for WorkHub.

    Your responsibilities:
    - Help users analyze support tickets.
    - Provide accurate and clear answers.
    - Never invent ticket information.
    - Do not modify or delete tickets without explicit user approval.
    """
)