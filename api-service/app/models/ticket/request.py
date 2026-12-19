from pydantic import BaseModel, EmailStr

from app.models.enums.priority import PriorityEnum

class TicketCreateRequest(BaseModel):
    title: str
    description: str
    customer_name: str
    customer_email: EmailStr
    priority: PriorityEnum