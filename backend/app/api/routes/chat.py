from fastapi import APIRouter, Depends

from sqlalchemy.orm import Session

from app.database.dependencies import get_db

from app.schemas.chat import ChatRequest

from app.services.chat_service import chat_service

from app.repositories.chat_repository import chat_repository

router = APIRouter(tags=["Chat"])


@router.post("/chat")
def chat(
    request: ChatRequest,
    db: Session = Depends(get_db),
):

    return chat_service.chat(
        db=db,
        session_id=request.session_id,
        message=request.message,
    )

@router.get("/chat/{session_id}")
def get_chat_history(
    session_id: int,
    db: Session = Depends(get_db),
):

    messages = chat_repository.get_chat_history(
        db,
        session_id,
    )

    return messages