from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String

from app.database.sqlite import Base


class IndexedFile(Base):

    __tablename__ = "files"

    id = Column(Integer, primary_key=True)

    name = Column(String)

    extension = Column(String)

    path = Column(String, unique=True)

    parent = Column(String)