from fastapi import APIRouter

from app.services.system.system_service import system_service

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