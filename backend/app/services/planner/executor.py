class Executor:

    def execute(
        self,
        plan,
    ):

        from app.services.router.dispatcher import dispatcher

        results = []

        print("\n========== Executor ==========")

        for i, command in enumerate(

            plan.commands,

            start=1,

        ):

            print(

                f"Executing Step {i}:",

                command.original,

            )

            result = dispatcher.dispatch(
                command
            )

            if result:

                results.append(result)

        return "\n\n".join(results)


executor = Executor()