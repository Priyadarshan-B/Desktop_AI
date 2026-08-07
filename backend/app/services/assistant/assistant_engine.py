from app.services.parser.command_parser import command_parser
from app.services.pipeline.pipeline import command_pipeline
from app.services.context.context_manager import context_manager

from app.services.planner.planner import planner
from app.services.planner.executor import executor

from app.services.compiler.command_compiler import command_compiler

from app.services.ai.prompt_builder import build_prompt
from app.services.ai.gemini import (
    ask_gemini,
    stream_gemini,
)


class AssistantEngine:

    # =====================================================
    # Process
    # =====================================================

    def process(
        self,
        message: str,
        history: list,
    ):

        # ---------------------------------------
        # Parse User Message
        # ---------------------------------------

        command = command_parser.parse(message)

        # ---------------------------------------
        # Native Desktop Command
        # ---------------------------------------

        if command.action and command.intent:

            command = command_pipeline.process(command)

            command = context_manager.resolve(command)

            command.parameters["history"] = history

            plan = planner.create_plan(command)

            result = executor.execute(plan)

            if result:

                context_manager.remember(command)

                return result

        # ---------------------------------------
        # AI Conversation
        # ---------------------------------------

        prompt = build_prompt(
            history,
            message,
        )

        response = ask_gemini(prompt)

        # ---------------------------------------
        # Execute Tool Calls Returned By Gemini
        # ---------------------------------------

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

            response += "\n\n"

            response += "\n".join(results)

        return response

    # =====================================================
    # Streaming
    # =====================================================

    def stream(
        self,
        message: str,
        history: list,
    ):

        # ---------------------------------------
        # Parse User Message
        # ---------------------------------------

        command = command_parser.parse(message)

        # ---------------------------------------
        # Native Desktop Command
        # ---------------------------------------

        if command.action and command.intent:

            command = command_pipeline.process(command)

            command = context_manager.resolve(command)

            command.parameters["history"] = history

            plan = planner.create_plan(command)

            result = executor.execute(plan)

            if result:

                context_manager.remember(command)

                yield {
                    "type": "token",
                    "content": result,
                }

                yield {
                    "type": "done",
                    "response": result,
                }

                return

        # ---------------------------------------
        # AI Conversation
        # ---------------------------------------

        prompt = build_prompt(
            history,
            message,
        )

        full_response = ""

        try:

            for token in stream_gemini(prompt):

                if not token:
                    continue

                full_response += token

                yield {
                    "type": "token",
                    "content": token,
                }

            # ---------------------------------------
            # Execute Tool Calls Returned By Gemini
            # ---------------------------------------

            commands = command_compiler.compile(full_response)

            if commands:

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

                    actions = "\n\n" + "\n".join(results)

                    full_response += actions

                    yield {
                        "type": "token",
                        "content": actions,
                    }

            yield {
                "type": "done",
                "response": full_response,
            }

        except Exception as ex:

            print("\n========== ASSISTANT STREAM ERROR ==========")
            print(ex)

            raise


assistant_engine = AssistantEngine()