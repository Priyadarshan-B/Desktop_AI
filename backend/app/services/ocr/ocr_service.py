from app.services.screenshot.screenshot_manager import screenshot_manager
from .ocr_manager import ocr_manager


class OCRService:

    def handle(self, command):

        print("\n========== OCR Service ==========")
        print(command)

        path = screenshot_manager.capture()

        text = ocr_manager.read(path)

        if not text.strip():

            return "No text detected."

        return (
            "📖 Screen Text\n\n"
            f"{text}"
        )


ocr_service = OCRService()