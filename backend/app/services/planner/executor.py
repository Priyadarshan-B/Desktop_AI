from app.services.router.dispatcher import dispatcher
from app.core.event_bus import event_bus


class Executor:

    def execute(
        self,
        plan,
    ):

        results = []

        print("\n========== Executor ==========")

        total = len(plan.commands)

        for index, command in enumerate(
            plan.commands,
            start=1,
        ):

            print(
                f"[{index}/{total}] Executing:",
                command.original,
            )

            # Notify UI
            event_bus.publish(
                "execution_started",
                {
                    "step": index,
                    "total": total,
                    "service": command.intent,
                    "action": command.action,
                    "target": command.target,
                },
            )

            result = dispatcher.dispatch(
                    command=command,
                    )

            if result:

                results.append(result)

                # Notify UI
                event_bus.publish(
                    "execution_finished",
                    {
                        "step": index,
                        "service": command.intent,
                        "result": result,
                    },
                )

            else:

                event_bus.publish(
                    "execution_failed",
                    {
                        "step": index,
                        "service": command.intent,
                    },
                )

        return "\n\n".join(results)


executor = Executor()