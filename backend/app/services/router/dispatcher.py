from app.services.registry.command_registry import command_registry

import app.services.registry.register_services


class Dispatcher:

    def dispatch(self, command):

        # ---------------------------------------
        # Intent must already be resolved
        # by the Pipeline
        # ---------------------------------------

        intent = command.intent

        if not intent:

            print("Dispatcher: No intent detected.")

            return None

        print(f"Detected Intent : {intent}")

        service = command_registry.get(intent)

        print(f"Service : {service}")

        if not service:

            print(f"No service registered for intent '{intent}'.")

            return None

        result = service.handle(command)

        print(f"Service Result : {result}")

        return result


dispatcher = Dispatcher()