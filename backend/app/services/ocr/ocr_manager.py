from pathlib import Path

import easyocr
import torch


class OCRManager:

    def __init__(self):

        self.reader = None
        self.loaded = False

    def _load(self):

        if self.loaded:
            return

        print("\n========== OCR ==========")
        print("Loading OCR model...")

        gpu = torch.cuda.is_available()

        print(f"GPU Available : {gpu}")

        if gpu:

            print(
                f"Using GPU : {torch.cuda.get_device_name(0)}"
            )

        else:

            print("Using CPU")

        self.reader = easyocr.Reader(

            ["en"],

            gpu=gpu,

        )

        self.loaded = True

        print("OCR Ready")
        print("=========================\n")

    def read(
        self,
        image_path,
    ):
        self._load()
        image_path = str(
            Path(image_path)
        )
        result = self.reader.readtext(
            image_path,
            detail=0,
            paragraph=True,
        )

        return "\n".join(result)


ocr_manager = OCRManager()