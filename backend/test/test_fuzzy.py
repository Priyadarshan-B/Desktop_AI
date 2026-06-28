import sys
from pathlib import Path

sys.path.append(
    str(Path(__file__).resolve().parents[1])
)

from app.services.entity.fuzzy_matcher import fuzzy_matcher

apps = [

    "vscode",
    "chrome",
    "spotify",
    "github",
    "youtube",
]

tests = [

    "vscod",
    "chrom",
    "spotfy",
    "git hub",
    "yotube",
]

for word in tests:

    print(
        word,
        "->",
        fuzzy_matcher.best_match(
            word,
            apps,
        ),
    )