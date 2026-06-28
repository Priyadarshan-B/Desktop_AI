import sys
from pathlib import Path

sys.path.append(
    str(Path(__file__).resolve().parents[1])
)

from app.services.parser.entity_detector import entity_detector

tests = [

    "Open VS",

    "Open VScod",

    "Play some music",

    "Watch videos",

    "Browse internet",

    "Open repository",

    "Open GitHub",

    "Open Gmail",

]

for test in tests:

    print("-" * 50)

    print(test)

    entity = entity_detector.detect(test)

    print(entity)