from datetime import datetime
from enum import Enum
from uuid import UUID

from pydantic import BaseModel, EmailStr

class TicketStatus(str, Enum):
    OPEN = "OPEN"
    IN_PROGRESS = "IN_PROGRESS"
    RESOLVED = "RESOLVED"
    CLOSED = "CLOSED"

class TicketPriority(str, Enum):
    LOW = "LOW"
    MEDIUM = "MEDIUM"
    HIGH = "HIGH"
    URGENT = "URGENT"

class TicketCreate(BaseModel):
    title: str
    description: str
    customer_name: str
    customer_email: EmailStr
    priority: TicketPriority

class TicketResponse(BaseModel):
    id: UUID
    title: str
    description: str
    customer_name: str
    customer_email: EmailStr
    status: TicketStatus
    priority: TicketPriority
    created_at: datetime
    updated_at: datetime