import sys
from pathlib import Path

sys.path.append(
    str(Path(__file__).resolve().parents[1])
)

from app.services.actions.action_executor import action_executor


plan = [

    {
        "action": "google",
        "query": "FastAPI"
    },

    {
        "action": "wait",
        "seconds": 2
    },

    {
        "action": "github",
        "query": "EDITH"
    }

]

print(

    action_executor.execute(plan)

)