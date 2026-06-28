from app.database.sqlite import SessionLocal
from app.repositories.file_repository import file_repository

from .file_open import file_open


class FileService:

    def handle(self, command):

        print("\n========== File Service ==========")
        print(f"Action : {command.action}")
        print(f"Target : {command.target}")

        if not command.target:
            return None

        filename = command.target

        db = SessionLocal()

        try:

            files = file_repository.search(
                db,
                filename,
            )

        finally:

            db.close()

        if not files:

            return f'No file found matching "{filename}".'

        # ---------------------------------------
        # OPEN FILE
        # ---------------------------------------

        if command.action == "open":

            file_open.open(files[0].path)

            return (
                f"📂 Opening File\n\n"
                f"Name : {files[0].name}\n"
                f"Path : {files[0].path}"
            )

        # ---------------------------------------
        # FIND FILE
        # ---------------------------------------

        if command.action in ["find", "search"]:

            response = (
                "📁 Matching Files\n\n"
            )

            for index, file in enumerate(
                files[:10],
                start=1,
            ):

                response += (
                    f"{index}. {file.name}\n"
                    f"   {file.path}\n\n"
                )

            return response

        return None


file_service = FileService()