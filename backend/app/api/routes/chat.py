from fastapi import APIRouter, Depends
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session

import json

from app.database.dependencies import get_db
from app.schemas.chat import ChatRequest
from app.services.chat_service import chat_service
from app.repositories.chat_repository import chat_repository

router = APIRouter(tags=["Chat"])


# =====================================================
# Normal Chat
# =====================================================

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


# =====================================================
# Streaming Chat
# =====================================================

@router.post("/chat/stream")
async def stream_chat(
    request: ChatRequest,
    db: Session = Depends(get_db),
):

    async def event_stream():

        try:

            async for event in chat_service.stream(
                db=db,
                session_id=request.session_id,
                message=request.message,
            ):

                yield f"data: {json.dumps(event)}\n\n"

        except Exception as ex:

            print("STREAM ERROR:", ex)

            yield f"data: {json.dumps({'type':'error','message':str(ex)})}\n\n"

    return StreamingResponse(
        event_stream(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )


# =====================================================
# History
# =====================================================

@router.get("/chat/{session_id}")
def get_chat_history(
    session_id: int,
    db: Session = Depends(get_db),
):

    return chat_repository.get_chat_history(
        db=db,
        session_id=session_id,
    )