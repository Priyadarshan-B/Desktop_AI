from pathlib import Path
import tempfile

from fastapi import APIRouter, UploadFile, File
from fastapi.responses import FileResponse

from app.services.voice.speech_to_text import speech_to_text

import pyttsx3

router = APIRouter(
    prefix="/voice",
    tags=["Voice"],
)


@router.post("/stt")
async def speech_to_text_route(
    audio: UploadFile = File(...),
):

    suffix = Path(audio.filename).suffix or ".webm"

    with tempfile.NamedTemporaryFile(
        delete=False,
        suffix=suffix,
    ) as temp:

        temp.write(await audio.read())

        path = temp.name

        print("\n========== AUDIO FILE ==========")
        print("Saved:", path)

    text = speech_to_text.transcribe(path)

    return {
        "text": text,
    }

# @router.post("/tts")
# async def text_to_speech_route(
#     payload: dict,
# ):

#     text = payload.get("text", "")

#     engine = pyttsx3.init()

#     output = tempfile.NamedTemporaryFile(
#         delete=False,
#         suffix=".wav",
#     )

#     output.close()

#     engine.save_to_file(
#         text,
#         output.name,
#     )

#     engine.runAndWait()

#     return FileResponse(
#         output.name,
#         media_type="audio/wav",
#         filename="speech.wav",
#     )