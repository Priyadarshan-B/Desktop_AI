from .intent import Intent
from .keywords import SYSTEM_KEYWORDS, FILE_KEYWORDS, WINDOW_KEYWORDS, PROCESS_KEYWORDS, TERMINAL_KEYWORDS

from app.services.applications.application_registry import application_registry
from app.services.browser.browser_registry import browser_registry


class IntentRouter:

    def classify(self, message: str) -> Intent:

        text = message.lower()

        # Applications
        if application_registry.find(text):

            return Intent.APPLICATION

        # Browser
        if browser_registry.find(text):

            return Intent.WEB

        # System
        if any(word in text for word in SYSTEM_KEYWORDS):

            return Intent.SYSTEM

        # Files
        if any(word in text for word in FILE_KEYWORDS):

            return Intent.FILE
        if any(word in text for word in WINDOW_KEYWORDS):

            return Intent.WINDOW
        if any(word in text for word in PROCESS_KEYWORDS):

            return Intent.PROCESS
        if any(word in text for word in TERMINAL_KEYWORDS):

            return Intent.TERMINAL

        return Intent.AI


intent_router = IntentRouter()