import sys
from pathlib import Path

sys.path.append(
    str(Path(__file__).resolve().parents[1])
)

from app.services.screenshot.screenshot_manager import screenshot_manager

path = screenshot_manager.capture()

print(path)