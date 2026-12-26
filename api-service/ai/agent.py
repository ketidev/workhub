from pydantic_ai import Agent
from ai.prompts.support_agent import SUPPORT_AGENT_INSTRUCTIONS
from ai.client import openai_model
from ai.tools.tickt_tools import search_tickets

agent = Agent(
    model=openai_model,
    instructions=SUPPORT_AGENT_INSTRUCTIONS,
    tools=[search_tickets],
)