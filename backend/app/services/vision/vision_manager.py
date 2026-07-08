from app.services.screenshot.screenshot_manager import screenshot_manager
from app.services.ocr.ocr_manager import ocr_manager

from app.services.ai.prompt_builder import build_prompt
from app.services.ai.gemini import ask_gemini


class VisionManager:

    def analyze(
        self,
        question: str,
        history: list,
    ):

        print("\n========== Vision Manager ==========")

        # -----------------------------
        # Capture Screen
        # -----------------------------

        image_path = screenshot_manager.capture()

        print("Screenshot :", image_path)

        # -----------------------------
        # OCR
        # -----------------------------

        text = ocr_manager.read(image_path)

        if not text.strip():

            return "No readable text was detected on the screen."

        # -----------------------------
        # Prompt
        # -----------------------------

        prompt = build_prompt(

            history,

            f"""
The user asked:

{question}

Below is the extracted screen text.

---------------------

{text}

---------------------

Answer the user's question using only this information.
""",

        )

        return ask_gemini(prompt)


vision_manager = VisionManager()