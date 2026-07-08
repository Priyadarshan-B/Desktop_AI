import sys
from pathlib import Path

sys.path.append(
    str(Path(__file__).resolve().parents[2])
)

from app.services.assistant.assistant_engine import assistant_engine


result = assistant_engine.process(

    "Open VS Code and open GitHub",

    history=[],

)

print(result)