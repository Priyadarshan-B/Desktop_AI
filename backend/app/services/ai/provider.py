from app.services.router.dispatcher import dispatcher

from .prompt_builder import build_prompt
from .gemini import ask_gemini


def generate_response(user_message: str, history: list):

    result = dispatcher.dispatch(user_message)

    if result:
        return result

    prompt = build_prompt(history, user_message)

    return ask_gemini(prompt)