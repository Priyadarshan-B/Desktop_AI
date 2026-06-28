import sys
from pathlib import Path

sys.path.append(
    str(Path(__file__).resolve().parents[1])
)


from app.services.parser.action_detector import action_detector
from app.services.parser.query_detector import query_detector

tests = [

    "Search Google for Python",

    "Search YouTube for AI",

    "Search FastAPI",

    "Search Google FastAPI",

]

for test in tests:

    action = action_detector.detect(test)

    print("-" * 40)

    print(test)

    print(

        query_detector.detect(
            test,
            action,
        )

    )