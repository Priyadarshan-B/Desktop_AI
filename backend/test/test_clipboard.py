import sys
from pathlib import Path

sys.path.append(
    str(Path(__file__).resolve().parents[1])
)

from app.services.clipboard.clipboard_manager import clipboard_manager

clipboard_manager.copy(
    "Hello EDITH"
)

print(
    clipboard_manager.paste()
)

clipboard_manager.clear()

print(
    clipboard_manager.paste()
)