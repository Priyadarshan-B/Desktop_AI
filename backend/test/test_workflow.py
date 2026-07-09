import sys
from pathlib import Path

sys.path.append(
    str(Path(__file__).resolve().parents[1])
)

from app.services.workflow.workflow_engine import workflow_engine


workflow_engine.execute(

    "search_google",

    query="FastAPI"

)

workflow_engine.execute(

    "search_youtube",

    query="Python"

)

workflow_engine.execute(

    "search_github",

    query="EDITH"

)