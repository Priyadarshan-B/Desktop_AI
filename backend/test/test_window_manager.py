import sys
from pathlib import Path

sys.path.append(
    str(Path(__file__).resolve().parents[1])
)

from app.services.windows.window_manager import window_manager

print(

    window_manager.minimize(
        "chrome"
    )

)