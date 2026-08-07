from sqlalchemy.orm import Session

from app.services.registry.command_registry import command_registry
import app.services.registry.register_services

from app.core.event_bus import event_bus


class Dispatcher:

    def dispatch(
        self,
        command,
        db: Session | None = None,
    ):

        intent = command.intent

        if not intent:

            event_bus.publish(
                "Unknown Command",
                command.original,
                "warning",
            )

            return None

        service = command_registry.get(intent)

        if not service:

            event_bus.publish(
                "Unknown Service",
                intent,
                "error",
            )

            return None

        event_bus.publish(
            f"{intent.title()} Started",
            command.original,
            "info",
        )

        try:

            # New Interface

            if hasattr(service, "execute"):

                result = service.execute(
                    db=db,
                    operation=command.action,
                    target=command.target,
                    entity=command.entity,
                    parameters=command.parameters,
                    command=command,
                )

            # Compatibility

            elif hasattr(service, "handle"):

                try:

                    result = service.handle(
                        command,
                        db,
                    )

                except TypeError:

                    result = service.handle(command)

            else:

                result = None

            event_bus.publish(
                f"{intent.title()} Completed",
                str(result) if result else "Success",
                "success",
            )

            return result

        except Exception as ex:

            event_bus.publish(
                f"{intent.title()} Failed",
                str(ex),
                "error",
            )

            raise


dispatcher = Dispatcher()