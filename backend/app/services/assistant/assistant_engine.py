from app.services.parser.command_parser import command_parser
from app.services.pipeline.pipeline import command_pipeline

from app.services.context.context_manager import context_manager

from app.services.planner.planner import planner
from app.services.planner.executor import executor

from app.services.compiler.command_compiler import command_compiler

from app.services.ai.prompt_builder import build_prompt
from app.services.ai.gemini import ask_gemini


class AssistantEngine:

    def process(
        self,
        message: str,
        history: list,
    ):

        # ---------------------------------------
        # Native Command
        # ---------------------------------------

        command = command_parser.parse(message)

        command = command_pipeline.process(command)

        command = context_manager.resolve(command)

        command.parameters["history"] = history

        plan = planner.create_plan(command)

        result = executor.execute(plan)

        if result:

            context_manager.remember(command)

            return result

        # ---------------------------------------
        # AI Planning
        # ---------------------------------------

        prompt = build_prompt(
            history,
            message,
        )

        response = ask_gemini(prompt)

        commands = command_compiler.compile(response)

        if not commands:

            return response

        results = []

        for command in commands:

            command = command_pipeline.process(command)

            command = context_manager.resolve(command)

            plan = planner.create_plan(command)

            result = executor.execute(plan)

            if result:

                context_manager.remember(command)

                results.append(result)

        if results:

            return "\n\n".join(results)

        return response


assistant_engine = AssistantEngine()