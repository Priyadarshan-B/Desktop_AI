import os

from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY"),
)

MODEL = "gemini-2.5-flash"


# =====================================================
# Normal Response
# =====================================================

def ask_gemini(prompt: str) -> str:

    response = client.models.generate_content(
        model=MODEL,
        contents=prompt,
    )

    return response.text or ""


# =====================================================
# Streaming Response
# =====================================================

def stream_gemini(prompt: str):

    stream = client.models.generate_content_stream(
        model=MODEL,
        contents=prompt,
    )

    for chunk in stream:

        text = getattr(chunk, "text", None)

        if not text:
            continue

        # Debug (remove later)
        print(f"STREAM CHUNK: {repr(text)}")

        yield text