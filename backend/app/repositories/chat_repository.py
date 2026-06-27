from sqlalchemy.orm import Session

from app.models.chat_session import ChatSession
from app.models.message import Message


class ChatRepository:

    def create_session(self, db: Session, title: str = "New Chat") -> ChatSession:
        session = ChatSession(title=title)

        db.add(session)
        db.commit()
        db.refresh(session)

        return session

    def get_session(self, db: Session, session_id: int):
        return (
            db.query(ChatSession)
            .filter(ChatSession.id == session_id)
            .first()
        )

    def list_sessions(self, db: Session):
        return (
            db.query(ChatSession)
            .order_by(ChatSession.created_at.desc())
            .all()
        )

    def save_message(
        self,
        db: Session,
        session_id: int,
        role: str,
        content: str,
    ):

        message = Message(
            session_id=session_id,
            role=role,
            content=content,
        )

        db.add(message)
        db.commit()
        db.refresh(message)

        return message

    def get_messages(self, db: Session, session_id: int):

        return (
            db.query(Message)
            .filter(Message.session_id == session_id)
            .order_by(Message.created_at.asc())
            .all()
        )
    
    def update_title(
        self,
        db: Session,
        session_id: int,
        title: str,
    ):

        session = self.get_session(db, session_id)

        if not session:
            return None

        session.title = title

        db.commit()

        db.refresh(session)

        return session
    
    def get_last_message(
        self,
        db: Session,
        session_id: int,
    ):

        return (
            db.query(Message)
            .filter(Message.session_id == session_id)
            .order_by(Message.created_at.desc())
            .first()
        )
    
    def get_chat_history(
    self,
    db: Session,
    session_id: int,
):

        return (
            db.query(Message)
            .filter(Message.session_id == session_id)
            .order_by(Message.created_at.asc())
            .all()
        )

    def delete_session(self, db: Session, session_id: int):

        session = (
            db.query(ChatSession)
            .filter(ChatSession.id == session_id)
            .first()
        )

        if not session:
            return False

        db.delete(session)
        db.commit()

        return True
    

chat_repository = ChatRepository()