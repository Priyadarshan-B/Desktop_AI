from app.services.parser.command_parser import command_parser
from app.services.pipeline.pipeline import command_pipeline
from app.services.planner.planner import planner
from app.services.planner.executor import executor

from app.services.ai.prompt_builder import build_prompt
from app.services.ai.gemini import ask_gemini


class AssistantEngine:

    def process(
        self,
        message: str,
        history: list,
    ):

        # -------------------------
        # Parse
        # -------------------------

        command = command_parser.parse(message)

        # -------------------------
        # Pipeline
        # -------------------------

        command = command_pipeline.process(command)

        # -------------------------
        # Context
        # -------------------------

        command.parameters["history"] = history

        # -------------------------
        # Planner
        # -------------------------

        plan = planner.create_plan(command)

        # -------------------------
        # Execute
        # -------------------------

        result = executor.execute(plan)

        if result:

            return result

        # -------------------------
        # AI Chat
        # -------------------------

        prompt = build_prompt(
            history,
            message,
        )

        return ask_gemini(prompt)


assistant_engine = AssistantEngine()