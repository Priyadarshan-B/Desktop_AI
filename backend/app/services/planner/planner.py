import re

from .execution_plan import ExecutionPlan
from .command_factory import command_factory

from app.services.parser.command_parser import command_parser
from app.services.pipeline.pipeline import command_pipeline


class Planner:

    SPLIT_PATTERN = re.compile(
        r"\b(?:and then|then|after that|after|and)\b",
        re.IGNORECASE,
    )

    def create_plan(
        self,
        command,
    ):

        plan = ExecutionPlan()

        message = command.original.strip()

        # -----------------------------------
        # Single command
        # -----------------------------------

        if not self.SPLIT_PATTERN.search(message):

            plan.commands.append(command)

            return plan

        # -----------------------------------
        # Multi-step command
        # -----------------------------------

        parts = [

            part.strip()

            for part in self.SPLIT_PATTERN.split(message)

            if part.strip()

        ]

        print("\n========== Planner ==========")

        for index, part in enumerate(parts, start=1):

            print(f"Step {index}: {part}")

            new_command = command_parser.parse(part)

            new_command = command_pipeline.process(
                new_command
            )

            new_command.parameters.update(
                command.parameters
            )

            plan.commands.append(
                new_command
            )

        return plan


planner = Planner()