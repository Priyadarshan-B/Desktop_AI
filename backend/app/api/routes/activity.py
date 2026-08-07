from fastapi import APIRouter

from app.core.event_bus import event_bus

router = APIRouter(
    prefix="/activity",
    tags=["Activity"],
)


@router.get("")
def get_activity():

    return event_bus.recent()


@router.post("")
def add_activity(item: dict):
    _activity.append(item)

    if len(_activity) > 100:
        _activity.pop(0)

    return {"success": True}