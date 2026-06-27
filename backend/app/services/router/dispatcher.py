from .intent import Intent

from .router import intent_router

from app.services.applications.application_service import application_service
from app.services.system.system_service import system_service
from app.services.files.file_service import file_service


class Dispatcher:

    def dispatch(

        self,

        message: str,

    ):

        intent = intent_router.classify(

            message

        )

        if intent == Intent.APPLICATION:

            result = application_service.handle(message)

            if result:

                return result
            
        if intent == Intent.SYSTEM:

            result = system_service.handle(message)

            if result:
                return result
            
        if intent == Intent.FILE:

            result = file_service.handle(message)

            if result:
                return result
            
dispatcher = Dispatcher()