import time
from sqlalchemy.orm import Session

from app.repositories.chat_repository import chat_repository
from app.services.assistant.assistant_engine import assistant_engine


class ChatService:

    # =====================================================
    # Normal Chat
    # =====================================================

    def chat(
        self,
        db: Session,
        session_id: int | None,
        message: str,
    ):

        if session_id is None:
            session = chat_repository.create_session(db)
            session_id = session.id

        chat_repository.save_message(
            db=db,
            session_id=session_id,
            role="user",
            content=message,
        )

        history = chat_repository.get_messages(
            db=db,
            session_id=session_id,
        )

        response = assistant_engine.process(
            message=message,
            history=history,
        )

        chat_repository.save_message(
            db=db,
            session_id=session_id,
            role="assistant",
            content=response,
        )

        return {
            "session_id": session_id,
            "response": response,
        }

    # =====================================================
    # Streaming Chat
    # =====================================================

    async def stream(
        self,
        db: Session,
        session_id: int | None,
        message: str,
    ):

        start = time.perf_counter()

        print("\n========== STREAM ==========")

        if session_id is None:
            session = chat_repository.create_session(db)
            session_id = session.id

        print(f"Session Ready : {time.perf_counter()-start:.2f}s")

        chat_repository.save_message(
            db=db,
            session_id=session_id,
            role="user",
            content=message,
        )

        print(f"User Saved    : {time.perf_counter()-start:.2f}s")

        history = chat_repository.get_messages(
            db=db,
            session_id=session_id,
        )

        print(f"History Ready : {time.perf_counter()-start:.2f}s")

        assistant_text = ""
        first_token = False

        try:

            for event in assistant_engine.stream(
                message=message,
                history=history,
            ):

                if event["type"] == "token":

                    if not first_token:
                        first_token = True
                        print(f"First Token  : {time.perf_counter()-start:.2f}s")

                    assistant_text += event["content"]

                    yield {
                        "type": "token",
                        "content": event["content"],
                    }

                elif event["type"] == "done":

                    if event.get("response"):
                        assistant_text = event["response"]

            print(f"LLM Finished : {time.perf_counter()-start:.2f}s")

            chat_repository.save_message(
                db=db,
                session_id=session_id,
                role="assistant",
                content=assistant_text,
            )

            print(f"Saved Reply  : {time.perf_counter()-start:.2f}s")

            yield {
                "type": "done",
                "session_id": session_id,
            }

            print(f"Completed    : {time.perf_counter()-start:.2f}s")

        except Exception as ex:

            print("\n========== STREAM ERROR ==========")
            print(ex)

            yield {
                "type": "error",
                "message": str(ex),
            }


chat_service = ChatService()