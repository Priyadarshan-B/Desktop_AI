from fastapi import APIRouter, Depends

from sqlalchemy.orm import Session

from app.database.dependencies import get_db
from app.repositories.chat_repository import chat_repository

router = APIRouter(prefix="/sessions", tags=["Sessions"])


@router.post("/")
def create_session(db: Session = Depends(get_db)):

    session = chat_repository.create_session(db)

    return {
        "id": session.id,
        "title": session.title
    }


@router.get("/")
def list_sessions(db: Session = Depends(get_db)):

    sessions = chat_repository.list_sessions(db)

    return sessions