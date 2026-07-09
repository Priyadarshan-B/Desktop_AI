from .session_context import SessionContext


class ContextManager:

    def __init__(self):

        self.context = SessionContext()

    def remember(self, command):

        if not command.target:
            return

        if command.intent == "application":

            self.context.last_application = {
                "target": command.target,
                "intent": command.intent,
                "entity": command.entity,
            }

        elif command.intent == "browser":

            self.context.last_browser = {
                "target": command.target,
                "intent": command.intent,
                "entity": command.entity,
            }

        elif command.intent == "file":

            self.context.last_file = {
                "target": command.target,
                "intent": command.intent,
                "entity": command.entity,
            }

        elif command.intent == "window":

            self.context.last_window = {
                "target": command.target,
                "intent": command.intent,
                "entity": command.entity,
            }

        print("\n========== Context ==========")
        print(self.context)

    def resolve(self, command):

        pronouns = {
            "it",
            "that",
            "this",
            "them",
        }

        if command.target not in pronouns:
            return command

        print("\n========== Context Resolve ==========")

        # ----------------------------------
        # Find the most recent remembered item
        # ----------------------------------

        info = (
            self.context.last_application
            or self.context.last_browser
            or self.context.last_file
            or self.context.last_window
        )

        if info:

            command.target = info["target"]
            command.intent = info["intent"]
            command.entity = info["entity"]

            print("Resolved Target :", command.target)
            print("Resolved Intent :", command.intent)

        else:

            print("No context found.")

        return command

context_manager = ContextManager()