import sys
from pathlib import Path

sys.path.append(
    str(Path(__file__).resolve().parents[1])
)

from app.services.parser.text_cleaner import text_cleaner

tests = [

    "Can you open VS Code?",

    "Please open Chrome.",

    "Could you launch Spotify?",

    "Would you open GitHub for me?",

    "I want to open VS Code.",

    "Kindly search Google for Python.",

]

for test in tests:

    print("-" * 50)

    print(text_cleaner.clean(test))