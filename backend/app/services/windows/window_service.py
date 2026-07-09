from app.core.execution.service import Service
from .window_manager import window_manager


class WindowService(Service):

    def execute(
        self,
        operation,
        target=None,
        entity=None,
        parameters=None,
        command=None,
    ):

        print("\n========== Window Service ==========")
        print(f"Operation : {operation}")
        print(f"Target    : {target}")

        if not target:

            return "No window specified."

        operations = {

            "switch": window_manager.activate,
            "activate": window_manager.activate,
            "focus": window_manager.activate,

            "minimize": window_manager.minimize,
            "maximize": window_manager.maximize,
            "restore": window_manager.restore,
            "close": window_manager.close,

        }

        func = operations.get(operation)

        if not func:

            return f"Unsupported operation '{operation}'."

        if func(target):

            return (
                f"{operation.title()} successful "
                f"for '{target}'."
            )

        return f"Window '{target}' not found."


window_service = WindowService()