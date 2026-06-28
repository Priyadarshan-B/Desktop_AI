import sys
from pathlib import Path

sys.path.append(
    str(Path(__file__).resolve().parents[1])
)

from app.services.parser.text_cleaner import text_cleaner
from app.services.parser.entity_extractor import entity_extractor

tests = [

    "Open VS",

    "Open GitHub",

    "Open Gmail",

    "Launch Chrome",

    "Can you open VS Code",

    "Please open Spotify",

    "Browse internet",

    "Watch videos",

    "Play some music",

]

for test in tests:

    cleaned = text_cleaner.clean(test)

    print("-" * 40)
    print("Original :", test)
    print("Cleaned  :", cleaned)
    print("Entity   :", entity_extractor.extract(cleaned))