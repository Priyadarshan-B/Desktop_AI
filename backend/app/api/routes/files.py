from fastapi import APIRouter

from app.services.files.index_service import index_service

router = APIRouter(
    prefix="/files",
    tags=["Files"],
)


@router.post("/reindex")
def reindex():

    index_service.start()

    return {

        "message": "File indexing started."

    }