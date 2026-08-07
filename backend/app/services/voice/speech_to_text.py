import os

# Add FFmpeg to PATH (EDITH local)
os.environ["PATH"] += os.pathsep + r"F:\Applications\ffmpeg-2026-06-15-git-44d082edc8-essentials_build\ffmpeg-2026-06-15-git-44d082edc8-essentials_build\bin"

from faster_whisper import WhisperModel


class SpeechToText:

    def __init__(self):

        self.model = WhisperModel(
            "base",
            device="cpu",
            compute_type="int8",
        )

    def transcribe(
        self,
        audio: str,
    ) -> str:

        segments, info = self.model.transcribe(
            audio,
            beam_size=5,
            language="en",
            vad_filter=True,
            vad_parameters={
                "min_silence_duration_ms": 300,
            },
            condition_on_previous_text=False,
            temperature=0.0,
        )

        text = " ".join(
            segment.text.strip()
            for segment in segments
        ).strip()

        print("\n========== STT ==========")
        print("Language   :", info.language)
        print("Duration   :", info.duration)
        print("Transcript :", text)

        return text


speech_to_text = SpeechToText()