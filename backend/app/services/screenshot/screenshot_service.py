from .screenshot_manager import screenshot_manager


class ScreenshotService:

    def handle(self, command):

        print("\n========== Screenshot Service ==========")
        print(command)

        path = screenshot_manager.capture()

        return (
            "📸 Screenshot captured\n\n"
            f"{path}"
        )


screenshot_service = ScreenshotService()