from pydantic_ai import Agent
from pydantic_ai.models.openai import OpenAIResponsesModel
from pydantic_ai.providers.openai import OpenAIProvider

from ai.config import settings
from prompts.support_agent import SUPPORT_AGENT_INSTRUCTIONS
from client import openai_model

agent = Agent(
    model=openai_model,
    instructions=SUPPORT_AGENT_INSTRUCTIONS
)