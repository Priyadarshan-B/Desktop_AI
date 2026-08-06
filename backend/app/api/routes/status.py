from fastapi import APIRouter

router = APIRouter(
    prefix="/status",
    tags=["Status"],
)


@router.get("")
def status():

    return {
        "online": True,
        "model": "Gemini",
        "planner": "Ready",
        "executor": "Ready",
        "memory": "Ready",
        "vision": "Idle",
        "voice": "Idle",
        "automation": "Idle",
    }