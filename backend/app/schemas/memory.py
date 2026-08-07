from pydantic import BaseModel


class MemoryRequest(BaseModel):

    category: str

    key: str

    value: str


class RecallRequest(BaseModel):

    category: str

    key: str


class ForgetRequest(BaseModel):

    category: str

    key: str