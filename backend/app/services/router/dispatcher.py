from app.services.registry.command_registry import command_registry

import app.services.registry.register_services


class Dispatcher:

    def dispatch(self, command):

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

        # Production Interface
        if hasattr(service, "execute"):

            result = service.execute(
                operation=command.action,
                target=command.target,
                entity=command.entity,
                parameters=command.parameters,
                command=command,
            )

        elif hasattr(service, "handle"):

            # Compatibility with services not yet migrated
            result = service.handle(command)

        else:

            result = None

        print(f"Service Result : {result}")

        return result


dispatcher = Dispatcher()