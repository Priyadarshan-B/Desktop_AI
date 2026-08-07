from sqlalchemy.orm import Session

from app.models.memory import Memory


class MemoryRepository:

    # ---------------- Remember ----------------

    def remember(
        self,
        db: Session,
        category: str,
        key: str,
        value: str,
    ):

        existing = (
            db.query(Memory)
            .filter(
                Memory.category == category,
                Memory.key == key,
            )
            .first()
        )

        if existing:

            existing.value = value

            db.commit()

            db.refresh(existing)

            return existing

        memory = Memory(
            category=category,
            key=key,
            value=value,
        )

        db.add(memory)

        db.commit()

        db.refresh(memory)

        return memory

    # ---------------- Recall ----------------

    def recall(
        self,
        db: Session,
        category: str | None = None,
        key: str | None = None,
    ):

        query = db.query(Memory)

        if category:

            query = query.filter(
                Memory.category == category
            )

        if key:

            query = query.filter(
                Memory.key == key
            )

        return query.all()

    # ---------------- Search ----------------

    def search(
        self,
        db: Session,
        keyword: str,
    ):

        return (
            db.query(Memory)
            .filter(
                Memory.value.ilike(f"%{keyword}%")
            )
            .all()
        )

    # ---------------- Forget ----------------

    def forget(
        self,
        db: Session,
        category: str,
        key: str,
    ):

        memory = (
            db.query(Memory)
            .filter(
                Memory.category == category,
                Memory.key == key,
            )
            .first()
        )

        if not memory:
            return False

        db.delete(memory)

        db.commit()

        return True

    # ---------------- All ----------------

    def all(
        self,
        db: Session,
    ):

        return (
            db.query(Memory)
            .order_by(
                Memory.updated_at.desc()
            )
            .all()
        )


memory_repository = MemoryRepository()