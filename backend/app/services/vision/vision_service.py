from .vision_manager import vision_manager


class VisionService:

    def handle(self, command):

        print("\n========== Vision Service ==========")

        history = command.parameters.get(
            "history",
            [],
        )

        return vision_manager.analyze(

            command.original,
            history,

        )


vision_service = VisionService()