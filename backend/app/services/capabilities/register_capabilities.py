from .capability_registry import capability_registry

from app.services.applications.application_service import (
    application_service,
)

capability_registry.register(

    "application",

    application_service,

)