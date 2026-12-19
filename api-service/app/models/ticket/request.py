from pydantic import BaseModel, EmailStr, Field

from app.models.enums.priority import PriorityEnum
from app.models.enums.status import StatusEnum

class TicketCreateRequest(BaseModel):
    title: str
    description: str
    customer_name: str
    customer_email: EmailStr
    priority: PriorityEnum

class TicketUpdateRequest(BaseModel):
    title: str = Field(default=None)
    description: str = Field(default=None)
    customer_name: str = Field(default=None)
    customer_email: EmailStr = Field(default=None)
    priority: PriorityEnum = Field(default=None)
    status: StatusEnum = Field(default=None)