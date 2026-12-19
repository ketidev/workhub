from enum import Enum


class ResponseMessage(str, Enum):
    CREATED = "{resource} created successfully"
    RETRIEVED = "{resource} retrieved successfully"
    LIST_RETRIEVED = "{resource} List retrieved successfully"
    UPDATED = "{resource} updated successfully"
    DELETED = "{resource} deleted successfully"
    NOT_FOUND = "{resource} not found"