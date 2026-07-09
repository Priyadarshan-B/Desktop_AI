from copy import deepcopy

from .workflow_loader import workflow_loader

from app.services.actions.action_executor import action_executor


class WorkflowEngine:

    def execute(

        self,

        workflow,

        **kwargs,

    ):

        steps = workflow_loader.get(workflow)

        if not steps:

            return "Workflow not found."

        plan = deepcopy(steps)

        for step in plan:

            for key, value in step.items():

                if (

                    isinstance(value, str)

                    and value.startswith("{")

                    and value.endswith("}")

                ):

                    variable = value[1:-1]

                    step[key] = kwargs.get(

                        variable,

                        "",

                    )

        return action_executor.execute(plan)


workflow_engine = WorkflowEngine()