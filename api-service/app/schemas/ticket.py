from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, EmailStr, Field, ConfigDict

from app.models.enums.priority import PriorityEnum
from app.models.enums.status import StatusEnum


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

    status: StatusEnum = Field(
        default=StatusEnum.OPEN,
        description="The current status of the ticket."
    )

    priority: PriorityEnum

    created_at: datetime

    updated_at: datetime