from app.core.execution.service import Service
from .vision_manager import vision_manager


class VisionService(Service):

    def execute(
        self,
        operation,
        target=None,
        entity=None,
        parameters=None,
        command=None,
    ):

        print("\n========== Vision Service ==========")
        print(f"Operation : {operation}")

        if operation == "analyze":

            path = target

            if not path:

                return "No image supplied."

            return vision_manager.analyze(path)

        return f"Unsupported operation '{operation}'."


vision_service = VisionService()