from app.models.file_index import IndexedFile


class FileRepository:

    def add(self, db, file):

        db.add(file)

        db.commit()

        db.refresh(file)

        return file

    def exists(self, db, path):

        return db.query(IndexedFile)\
            .filter(IndexedFile.path == path)\
            .first()

    def search(self, db, keyword):

        return db.query(IndexedFile)\
            .filter(
                IndexedFile.name.ilike(
                    f"%{keyword}%"
                )
            ).all()


file_repository = FileRepository()