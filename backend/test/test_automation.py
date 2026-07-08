import sys
from pathlib import Path

sys.path.append(
    str(Path(__file__).resolve().parents[1])
)

from app.services.automation.automation_manager import automation_manager

print("Move in 3 seconds...")

automation_manager.wait(3)

automation_manager.move(600, 300)

automation_manager.click()