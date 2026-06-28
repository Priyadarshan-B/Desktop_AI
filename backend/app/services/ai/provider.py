from app.services.assistant.assistant_engine import assistant_engine


def generate_response(
    user_message: str,
    history: list,
):

    return assistant_engine.process(
        message=user_message,
        history=history,
    )