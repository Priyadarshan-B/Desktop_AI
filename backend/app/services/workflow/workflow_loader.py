import json
from pathlib import Path


class WorkflowLoader:

    def __init__(self):

        file = (

            Path(__file__).parent

            / "workflows.json"

        )

        with open(

            file,

            encoding="utf-8",

        ) as f:

            self.workflows = json.load(f)

    def get(

        self,

        name,

    ):

        return self.workflows.get(name)


workflow_loader = WorkflowLoader()