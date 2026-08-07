from datetime import datetime

from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    DateTime,
)

from app.database.database import Base


class Memory(Base):

    __tablename__ = "memory"

    id = Column(
        Integer,
        primary_key=True,
        index=True,
    )

    category = Column(
        String(50),
        nullable=False,
    )

    key = Column(
        String(150),
        nullable=False,
    )

    value = Column(
        Text,
        nullable=False,
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow,
    )

    updated_at = Column(
        DateTime,
        default=datetime.utcnow,
        onupdate=datetime.utcnow,
    )