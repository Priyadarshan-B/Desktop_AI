from app.services.parser.command_parser import command_parser
from app.services.pipeline.pipeline import command_pipeline
from app.services.router.dispatcher import dispatcher

from app.services.ai.prompt_builder import build_prompt
from app.services.ai.gemini import ask_gemini


class AssistantEngine:

    def process(
        self,
        message: str,
        history: list,
    ):

        command = command_parser.parse(message)

        command = command_pipeline.process(command)

        result = dispatcher.dispatch(command)

        if result:

            return result

        prompt = build_prompt(
            history,
            message,
        )

        return ask_gemini(prompt)


assistant_engine = AssistantEngine()