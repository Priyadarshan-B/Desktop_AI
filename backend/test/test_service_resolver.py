import sys
from pathlib import Path

sys.path.append(
    str(Path(__file__).resolve().parents[1])
)

from app.services.entity.entity_resolver import entity_resolver

tests = [

    "process",

    "window",

    "clipboard",

    "volume",

    "brightness",

    "screenshot",

]

for test in tests:

    print("-" * 40)

    print(test)

    print(entity_resolver.resolve(test))