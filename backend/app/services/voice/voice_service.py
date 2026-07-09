from app.core.execution.service import Service

from .text_to_speech import text_to_speech


class VoiceService(Service):

    def execute(

        self,

        operation,

        target=None,

        entity=None,

        parameters=None,

        command=None,

    ):

        if operation == "speak":

            text_to_speech.speak(target)

            return "Done."

        return "Unsupported operation."


voice_service = VoiceService()