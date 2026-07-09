from .registry import service_registry


class ExecutionEngine:

    def execute(

        self,

        task: dict,

    ):

        service_name = task.get("service")

        operation = task.get("operation")

        service = service_registry.get(
            service_name
        )

        if not service:

            return {

                "success": False,

                "message":
                    f"Unknown service '{service_name}'."

            }

        kwargs = {

            k: v

            for k, v in task.items()

            if k not in (

                "service",

                "operation",

            )

        }

        return service.execute(

            operation,

            **kwargs,

        )


execution_engine = ExecutionEngine()