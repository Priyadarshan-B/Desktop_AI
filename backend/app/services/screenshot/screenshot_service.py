from app.core.execution.service import Service
from .screenshot_manager import screenshot_manager


class ScreenshotService(Service):

    def execute(
        self,
        operation,
        target=None,
        entity=None,
        parameters=None,
        command=None,
    ):

        print("\n========== Screenshot Service ==========")
        print(f"Operation : {operation}")

        if operation in {

            "capture",
            "take",
            "screenshot",

        }:

            path = screenshot_manager.capture()

            return (
                "Screenshot captured.\n\n"
                f"{path}"
            )

        return f"Unsupported operation '{operation}'."


screenshot_service = ScreenshotService()