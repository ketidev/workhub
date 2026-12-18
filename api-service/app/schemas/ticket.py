from datetime import datetime
from uuid import UUID
from pydantic import BaseModel, EmailStr

from app.models.ticket import TicketStatus, TicketPriority


class TicketSchema(BaseModel):
    id: UUID
    title: str
    description: str
    customer_name: str
    customer_email: EmailStr
    status: TicketStatus
    priority: TicketPriority
    created_at: datetime
    updated_at: datetime