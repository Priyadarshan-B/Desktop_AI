from .router import intent_router

from app.services.registry.command_registry import command_registry

import app.services.registry.register_services


class Dispatcher:

    def dispatch(self, command):

        # ---------------------------------------
        # Use intent resolved by the pipeline
        # ---------------------------------------

        if command.intent:

            intent = command.intent

        else:

            intent = intent_router.classify(
                command.normalized
            ).value

            command.intent = intent

        print(f"Detected Intent : {intent}")

        service = command_registry.get(intent)

        print(f"Service : {service}")

        if service:

            result = service.handle(command)

            print(f"Service Result : {result}")

            return result

        print("No service found.")

        return None


dispatcher = Dispatcher()