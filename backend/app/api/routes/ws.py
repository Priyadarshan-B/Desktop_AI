from fastapi import APIRouter, WebSocket

from app.core.websocket_manager import websocket_manager

router = APIRouter()


@router.websocket("/ws/activity")
async def websocket_activity(
    websocket: WebSocket,
):

    await websocket_manager.connect(websocket)

    try:

        while True:

            await websocket.receive_text()

    except Exception:

        websocket_manager.disconnect(websocket)