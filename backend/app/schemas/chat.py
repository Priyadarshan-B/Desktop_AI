from typing import Optional

from pydantic import BaseModel


class ChatRequest(BaseModel):
    session_id: Optional[int] = None
    message: str


class ChatResponse(BaseModel):
    session_id: int
    response: str