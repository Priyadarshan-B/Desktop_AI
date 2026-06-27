from .intent import Intent
from .keywords import *


class IntentRouter:

    def classify(self, message: str) -> Intent:

        text = message.lower()

        if any(word in text for word in APPLICATION_KEYWORDS):
            return Intent.APPLICATION

        if any(word in text for word in SYSTEM_KEYWORDS):
            return Intent.SYSTEM

        if any(word in text for word in FILE_KEYWORDS):
            return Intent.FILE

        if any(word in text for word in WEB_KEYWORDS):
            return Intent.WEB

        return Intent.AI


intent_router = IntentRouter()