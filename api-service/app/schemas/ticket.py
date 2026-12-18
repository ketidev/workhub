from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, EmailStr, Field, ConfigDict

from app.models.ticket import TicketStatus, TicketPriority


class TicketSchema(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID

    title: str = Field(
        ...,
        min_length=3,
        max_length=150
    )

    description: str = Field(
        ...,
        min_length=10,
        max_length=5000
    )

    customer_name: str = Field(
        ...,
        min_length=2,
        max_length=100
    )

    customer_email: EmailStr

    status: TicketStatus = Field(
        default=TicketStatus.OPEN,
        description="The current status of the ticket."
    )

    priority: TicketPriority

    created_at: datetime

    updated_at: datetime