import sys
from pathlib import Path

sys.path.append(
    str(Path(__file__).resolve().parents[1])
)

from app.services.volume.volume_manager import volume_manager

print(volume_manager.get())

volume_manager.set(30)

print(volume_manager.get())