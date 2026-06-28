import sys
from pathlib import Path

sys.path.append(
    str(Path(__file__).resolve().parents[1])
)

from app.services.parser.action_detector import action_detector

tests = [

    "Open VS",

    "Launch Chrome",

    "Start Spotify",

    "Play some music",

    "Watch videos",

    "Browse internet",

    "Search Google",

    "Find report",

    "Shutdown",

]

for test in tests:

    print(test)

    print(
        " -> ",
        action_detector.detect(test)
    )

    print()