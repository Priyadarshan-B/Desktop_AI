from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base
from sqlalchemy.orm import sessionmaker

from app.core.paths import DATA_DIR

# Ensure the data directory exists
DATA_DIR.mkdir(exist_ok=True)

DATABASE_PATH = DATA_DIR / "file_index.db"

engine = create_engine(
    f"sqlite:///{DATABASE_PATH}",
    echo=False,
)

SessionLocal = sessionmaker(
    bind=engine,
    autoflush=False,
    autocommit=False,
)

Base = declarative_base()