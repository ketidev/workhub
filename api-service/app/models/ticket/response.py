from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, EmailStr
from app.models.enums.priority import PriorityEnum
from app.models.enums.status import StatusEnum

class TicketResponse(BaseModel):
    id: UUID
    title: str
    description: str
    customer_name: str
    customer_email: EmailStr
    status: StatusEnum
    priority: PriorityEnum
    created_at: datetime
    updated_at: datetime