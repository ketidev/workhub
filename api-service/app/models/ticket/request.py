from pydantic import BaseModel, EmailStr

from app.models.enums.priority import PriorityEnum
from app.models.enums.status import StatusEnum

class TicketCreateRequest(BaseModel):
    title: str
    description: str
    customer_name: str
    customer_email: EmailStr
    priority: PriorityEnum

class TicketUpdateRequest(BaseModel):
    title: str | None = None
    description: str | None = None
    customer_name: str | None = None
    customer_email: EmailStr | None = None
    priority: PriorityEnum | None = None
    status: StatusEnum | None = None