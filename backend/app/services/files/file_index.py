import json
from pathlib import Path

from app.core.paths import CONFIG_DIR
from app.database.sqlite import SessionLocal
from app.models.file_index import IndexedFile
from app.repositories.file_repository import file_repository

CONFIG_FILE = CONFIG_DIR / "index_paths.json"

if CONFIG_FILE.exists():

    with open(CONFIG_FILE, "r", encoding="utf-8") as f:
        config = json.load(f)

    SEARCH_PATHS = [
        Path(path)
        for path in config["paths"]
    ]

else:

    SEARCH_PATHS = [
        Path.home() / "Desktop",
        Path.home() / "Documents",
        Path.home() / "Downloads",
    ]


class FileIndexer:

    def build(self):

        db = SessionLocal()

        total = 0

        try:

            for root in SEARCH_PATHS:

                if not root.exists():
                    continue

                for file in root.rglob("*"):

                    if not file.is_file():
                        continue

                    path = str(file)

                    if file_repository.exists(db, path):
                        continue

                    indexed = IndexedFile(

                        name=file.name,

                        extension=file.suffix,

                        parent=str(file.parent),

                        path=path,

                    )

                    try:

                        file_repository.add(
                            db,
                            indexed,
                        )

                        total += 1

                    except Exception:

                        db.rollback()

        finally:

            db.close()

        return total


file_indexer = FileIndexer()