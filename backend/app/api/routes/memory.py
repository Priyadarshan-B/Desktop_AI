from fastapi import APIRouter, Depends

from sqlalchemy.orm import Session

from app.database.dependencies import get_db

from app.repositories.memory_repository import memory_repository

from app.schemas.memory import (
    MemoryRequest,
    RecallRequest,
    ForgetRequest,
)

router = APIRouter(
    prefix="/memory",
    tags=["Memory"],
)


# ---------------- Remember ----------------


@router.post("/remember")
def remember(
    request: MemoryRequest,
    db: Session = Depends(get_db),
):

    memory = memory_repository.remember(
        db=db,
        category=request.category,
        key=request.key,
        value=request.value,
    )

    return {
        "status": "success",
        "memory": {
            "id": memory.id,
            "category": memory.category,
            "key": memory.key,
            "value": memory.value,
        },
    }


# ---------------- Recall ----------------


@router.post("/recall")
def recall(
    request: RecallRequest,
    db: Session = Depends(get_db),
):

    memories = memory_repository.recall(
        db=db,
        category=request.category,
        key=request.key,
    )

    return [
        {
            "category": m.category,
            "key": m.key,
            "value": m.value,
        }
        for m in memories
    ]


# ---------------- Forget ----------------


@router.post("/forget")
def forget(
    request: ForgetRequest,
    db: Session = Depends(get_db),
):

    deleted = memory_repository.forget(
        db=db,
        category=request.category,
        key=request.key,
    )

    return {
        "deleted": deleted,
    }


# ---------------- All ----------------


@router.get("/all")
def all_memory(
    db: Session = Depends(get_db),
):

    memories = memory_repository.all(db)

    return [
        {
            "category": m.category,
            "key": m.key,
            "value": m.value,
        }
        for m in memories
    ]