from pathlib import Path

import easyocr


class OCRManager:

    def __init__(self):

        print("Loading OCR model...")

        self.reader = easyocr.Reader(
            ["en"],
            gpu=False,
        )

        print("OCR Ready")

    def read(self, image_path):

        image = Path(image_path)

        if not image.exists():

            return ""

        result = self.reader.readtext(
            str(image),
            detail=0,
            paragraph=True,
        )

        return "\n".join(result)


ocr_manager = OCRManager()