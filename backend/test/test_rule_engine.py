import sys
from pathlib import Path

sys.path.append(
    str(Path(__file__).resolve().parents[1])
)

from app.services.entity.rule_engine import rule_engine

tests = [

    "I want to write python code",

    "Let's watch some videos",

    "I need to browse the internet",

    "Open my email",

    "Open repository",

    "Play some music",

]

for test in tests:

    print(test)

    print(" -> ", rule_engine.resolve(test))

    print()