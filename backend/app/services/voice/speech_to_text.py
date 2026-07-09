from faster_whisper import WhisperModel


class SpeechToText:

    def __init__(self):

        self.model = WhisperModel(

            "base",

            device="cpu",

            compute_type="int8",

        )

    def transcribe(self, audio):

        segments, _ = self.model.transcribe(audio)

        return " ".join(

            s.text

            for s in segments

        )


speech_to_text = SpeechToText()