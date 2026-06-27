from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parents[2]

APP_DIR = BACKEND_DIR / "app"

CONFIG_DIR = BACKEND_DIR / "config"

DATA_DIR = BACKEND_DIR / "data"

LOGS_DIR = BACKEND_DIR / "logs"

MODELS_DIR = BACKEND_DIR / "models"