from .capability_registry import capability_registry


class CapabilityRouter:

    def execute(

        self,

        capability,

        operation,

        **kwargs,

    ):

        service = capability_registry.get(capability)

        if not service:

            return (
                f"Capability '{capability}' not found."
            )

        return service.execute(

            operation,

            **kwargs,

        )


capability_router = CapabilityRouter()