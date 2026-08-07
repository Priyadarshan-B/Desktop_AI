from fastapi import APIRouter

from app.services.system.system_info import system_monitor

router = APIRouter(
    prefix="/status",
    tags=["Status"],
)


@router.get("")
def status():

    return {
        "cpu": system_monitor.cpu(),
        "ram": system_monitor.ram(),
        "disk": system_monitor.disk(),
        "battery": system_monitor.battery(),
        "system": system_monitor.system(),
    }