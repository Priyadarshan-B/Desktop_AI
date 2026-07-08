from pathlib import Path
from datetime import datetime

import mss
from PIL import Image


class ScreenshotManager:

    def __init__(self):

        self.folder = Path("screenshots")

        self.folder.mkdir(exist_ok=True)

    def capture(self):

        filename = datetime.now().strftime(
            "%Y%m%d_%H%M%S"
        )

        path = self.folder / f"{filename}.png"

        with mss.mss() as sct:

            monitor = sct.monitors[1]

            image = sct.grab(monitor)

            img = Image.frombytes(

                "RGB",

                image.size,

                image.rgb,

            )

            img.save(path)

        return str(path)


screenshot_manager = ScreenshotManager()