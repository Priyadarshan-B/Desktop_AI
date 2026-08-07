from sqlalchemy.orm import Session

from app.repositories.memory_repository import memory_repository


class MemoryService:

    # ---------------- Handle ----------------

    def handle(
        self,
        command,
        db: Session,
    ):

        action = (command.action or "").lower()

        target = command.target or ""

        params = command.parameters or {}

        category = params.get(
            "category",
            "general",
        )

        # ---------------- Remember ----------------

        if action == "remember":

            value = params.get("value")

            if not value:
                return "Nothing to remember."

            memory_repository.remember(
                db=db,
                category=category,
                key=target,
                value=value,
            )

            return (
                f"I'll remember that your "
                f"{target} is {value}, Boss."
            )

        # ---------------- Recall ----------------

        if action == "recall":

            memories = memory_repository.recall(
                db=db,
                category=category,
                key=target,
            )

            if not memories:
                return (
                    "I couldn't find anything "
                    "related to that."
                )

            if len(memories) == 1:

                return memories[0].value

            return "\n".join(
                f"• {m.key}: {m.value}"
                for m in memories
            )

        # ---------------- Search ----------------

        if action == "search":

            keyword = params.get("keyword", target)

            memories = memory_repository.search(
                db=db,
                keyword=keyword,
            )

            if not memories:

                return "No matching memories found."

            return "\n".join(
                f"• {m.key}: {m.value}"
                for m in memories
            )

        # ---------------- Forget ----------------

        if action == "forget":

            deleted = memory_repository.forget(
                db=db,
                category=category,
                key=target,
            )

            if deleted:

                return (
                    f"I've forgotten your {target}."
                )

            return (
                "I couldn't find anything "
                "to forget."
            )

        # ---------------- All ----------------

        if action == "all":

            memories = memory_repository.all(db)

            if not memories:

                return "Memory is empty."

            return "\n".join(
                f"[{m.category}] {m.key}: {m.value}"
                for m in memories
            )

        return None


memory_service = MemoryService()