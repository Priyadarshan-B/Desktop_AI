from pathlib import Path
import shutil

from app.core.execution.service import Service

from app.database.sqlite import SessionLocal
from app.repositories.file_repository import file_repository

from .file_open import file_open


class FileService(Service):

    def execute(
        self,
        operation,
        target=None,
        entity=None,
        parameters=None,
        command=None,
    ):

        print("\n========== File Service ==========")
        print(f"Operation : {operation}")
        print(f"Target    : {target}")

        parameters = parameters or {}

        # ---------------------------------------
        # CREATE FILE
        # ---------------------------------------

        if operation == "create":

            if not target:

                return "No filename supplied."

            path = Path(target)

            path.parent.mkdir(
                parents=True,
                exist_ok=True,
            )

            path.touch(
                exist_ok=True,
            )

            return f"Created\n\n{path}"

        # ---------------------------------------
        # CREATE FOLDER
        # ---------------------------------------

        if operation == "mkdir":

            Path(target).mkdir(

                parents=True,

                exist_ok=True,

            )

            return f"Folder created.\n\n{target}"

        # ---------------------------------------
        # DELETE
        # ---------------------------------------

        if operation == "delete":

            path = Path(target)

            if not path.exists():

                return "File not found."

            if path.is_dir():

                shutil.rmtree(path)

            else:

                path.unlink()

            return "Deleted successfully."

        # ---------------------------------------
        # RENAME
        # ---------------------------------------

        if operation == "rename":

            source = Path(target)

            new_name = parameters.get("new_name")

            if not new_name:

                return "New name missing."

            source.rename(

                source.with_name(new_name)

            )

            return "Renamed."

        # ---------------------------------------
        # MOVE
        # ---------------------------------------

        if operation == "move":

            destination = parameters.get(

                "destination"

            )

            shutil.move(

                target,

                destination,

            )

            return "Moved."

        # ---------------------------------------
        # COPY
        # ---------------------------------------

        if operation == "copy":

            destination = parameters.get(

                "destination"

            )

            shutil.copy2(

                target,

                destination,

            )

            return "Copied."

        # ---------------------------------------
        # SEARCH DATABASE
        # ---------------------------------------

        db = SessionLocal()

        try:

            files = file_repository.search(

                db,

                target,

            )

        finally:

            db.close()

        if not files:

            return f'No file found matching "{target}".'

        # ---------------------------------------
        # OPEN
        # ---------------------------------------

        if operation == "open":

            file_open.open(

                files[0].path

            )

            return (

                f"Opening\n\n"

                f"{files[0].path}"

            )

        # ---------------------------------------
        # FIND
        # ---------------------------------------

        if operation in {

            "find",

            "search",

            "list",

        }:

            response = []

            for i, file in enumerate(

                files[:10],

                start=1,

            ):

                response.append(

                    f"{i}. {file.name}\n"

                    f"   {file.path}"

                )

            return "\n\n".join(response)

        return f"Unsupported operation '{operation}'."


file_service = FileService()