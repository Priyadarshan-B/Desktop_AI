from app.database.sqlite import SessionLocal
from app.repositories.file_repository import file_repository

from .file_open import file_open


class FileService:

    def handle(self, message: str):

        text = message.lower()

        # ------------------------
        # OPEN FILE
        # ------------------------

        if "open" in text:

            filename = (
                text.replace("open", "")
                .replace("file", "")
                .strip()
            )

            db = SessionLocal()

            try:

                files = file_repository.search(db, filename)

            finally:

                db.close()

            if not files:
                return f'No file found matching "{filename}".'

            file_open.open(files[0].path)

            return (
                f"📂 Opening file\n\n"
                f"{files[0].name}\n"
                f"{files[0].path}"
            )

        # ------------------------
        # FIND FILE
        # ------------------------

        if "find" in text or "search" in text:

            filename = (
                text.replace("find", "")
                .replace("search", "")
                .replace("file", "")
                .strip()
            )

            db = SessionLocal()

            try:

                files = file_repository.search(db, filename)

            finally:

                db.close()

            if not files:
                return f'No file found matching "{filename}".'

            response = "📁 Matching Files\n\n"

            for i, file in enumerate(files[:10], start=1):

                response += (
                    f"{i}. {file.name}\n"
                    f"   {file.path}\n\n"
                )

            return response

        return None


file_service = FileService()