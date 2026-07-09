import json

from .command_factory import command_factory
from .plan_validator import plan_validator
from .service_mapper import service_mapper
from .operation_mapper import operation_mapper


class CommandCompiler:

    def compile(
        self,
        response: str,
    ):

        try:

            plan = json.loads(response)

        except Exception:

            return None

        tasks = plan.get("tasks", [])

        commands = []

        for task in tasks:

            if not plan_validator.validate(task):

                continue

            service = service_mapper.resolve(

                task.get("service")

            )

            if not service:

                continue

            task["service"] = service

            task["operation"] = operation_mapper.resolve(

                task.get("operation")

            )

            commands.append(

                command_factory.create(task)

            )

        return commands


command_compiler = CommandCompiler()