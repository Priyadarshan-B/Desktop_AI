from app.core.execution.service import Service
from .terminal_manager import terminal_manager


class TerminalService(Service):

    def execute(
        self,
        operation,
        target=None,
        entity=None,
        parameters=None,
        command=None,
    ):

        print("\n========== Terminal Service ==========")
        print(f"Operation : {operation}")

        parameters = parameters or {}

        if operation == "open":

            return terminal_manager.open()

        if operation == "run":

            if not target:

                target = parameters.get("command")

            if not target:

                return "No command supplied."

            cwd = parameters.get("cwd")

            return terminal_manager.run(
                target,
                cwd,
            )
        
        if operation == "close":

            return terminal_manager.close()

        return f"Unsupported operation '{operation}'."


terminal_service = TerminalService()