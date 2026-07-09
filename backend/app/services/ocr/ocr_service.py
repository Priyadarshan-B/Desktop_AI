from app.core.execution.service import Service
from .ocr_manager import ocr_manager


class OCRService(Service):

    def execute(
        self,
        operation,
        target=None,
        entity=None,
        parameters=None,
        command=None,
    ):

        print("\n========== OCR Service ==========")
        print(f"Operation : {operation}")

        if operation == "read":

            path = target

            if not path:

                return "No image provided."

            return ocr_manager.read(path)

        return f"Unsupported operation '{operation}'."


ocr_service = OCRService()