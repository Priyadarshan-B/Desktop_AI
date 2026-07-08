import sys
from pathlib import Path

sys.path.append(
    str(Path(__file__).resolve().parents[1])
)

from app.services.ocr.ocr_manager import ocr_manager

text = ocr_manager.read(
    "screenshots/20260708_183312.png"
)

print(text)