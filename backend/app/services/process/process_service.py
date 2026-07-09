from app.core.execution.service import Service
from .process_manager import process_manager


class ProcessService(Service):

    def execute(
        self,
        operation,
        target=None,
        entity=None,
        parameters=None,
        command=None,
    ):

        print("\n========== Process Service ==========")
        print(f"Operation : {operation}")
        print(f"Target    : {target}")

        # -------------------------------------
        # List Running Processes
        # -------------------------------------

        if operation == "list":

            apps = process_manager.running()

            if not apps:

                return "No running processes found."

            response = ["Running Applications", ""]

            for i, app in enumerate(apps[:50], start=1):

                response.append(
                    f"{i}. {app['name']} (PID: {app['pid']})"
                )

            return "\n".join(response)

        # -------------------------------------
        # Kill Process
        # -------------------------------------

        if operation in {

            "kill",
            "terminate",
            "end",
            "close",

        }:

            if not target:

                return "No application specified."

            count = process_manager.kill(target)

            if count == 0:

                return (
                    f"No running process found for '{target}'."
                )

            return (
                f"Killed {count} process(es) matching '{target}'."
            )

        # -------------------------------------

        return f"Unsupported operation '{operation}'."


process_service = ProcessService()