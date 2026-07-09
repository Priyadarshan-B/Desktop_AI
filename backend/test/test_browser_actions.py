import sys
from pathlib import Path

sys.path.append(
    str(Path(__file__).resolve().parents[1])
)

from app.services.actions.browser_actions import browser_actions


browser_actions.google(
    "FastAPI"
)

browser_actions.youtube(
    "Python Tutorial"
)

browser_actions.github(
    "EDITH"
)