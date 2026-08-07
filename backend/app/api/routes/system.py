from fastapi import APIRouter

from app.services.system.system_service import system_service
from app.services.system.system_info import system_monitor

router = APIRouter(
    prefix="/system",
    tags=["System"]
)


@router.get("/vscode")
def open_vscode():

    return system_service.open_vscode()


@router.get("/explorer")
def open_explorer():

    return system_service.open_explorer()


@router.get("/cmd")
def open_cmd():

    return system_service.open_cmd()


@router.get("/powershell")
def open_powershell():

    return system_service.open_powershell()

@router.get("/status")
def system_status():

    cpu = system_monitor.cpu()

    ram = system_monitor.ram()

    disk = system_monitor.disk()

    battery = system_monitor.battery()

    system = system_monitor.system()

    return {
        "cpu": cpu,
        "ram": ram,
        "disk": disk,
        "battery": battery,
        "system": system,
        "modules": {
            "planner": "Ready",
            "memory": "Ready",
            "voice": "Idle",
            "vision": "Idle",
            "browser": "Ready",
            "model": "Gemini 2.5"
        }
    }