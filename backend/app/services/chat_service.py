from sqlalchemy.orm import Session

from app.repositories.chat_repository import chat_repository
from app.services.ai.provider import generate_response


class ChatService:

    def chat(self, db: Session, session_id: int | None, message: str):

        # Create session automatically
        if session_id is None:

            session = chat_repository.create_session(db)

            session_id = session.id

        # Save user message
        chat_repository.save_message(
            db=db,
            session_id=session_id,
            role="user",
            content=message,
        )

        # Load history
        history = chat_repository.get_messages(
            db=db,
            session_id=session_id,
        )

        # Ask AI
        ai_response = generate_response(
            user_message=message,
            history=history,
        )

        # Save assistant response
        chat_repository.save_message(
            db=db,
            session_id=session_id,
            role="assistant",
            content=ai_response,
        )

        return {
            "session_id": session_id,
            "response": ai_response,
        }


chat_service = ChatService()