from app.core.execution.service import Service
from .clipboard_manager import clipboard_manager


class ClipboardService(Service):

    def execute(
        self,
        operation,
        target=None,
        entity=None,
        parameters=None,
        command=None,
    ):

        print("\n========== Clipboard Service ==========")
        print(f"Operation : {operation}")
        print(f"Target    : {target}")

        # ---------------------------------------
        # Show Clipboard
        # ---------------------------------------

        if operation in {

            "show",
            "paste",
            "read",

        }:

            text = clipboard_manager.paste()

            if not text:

                return "Clipboard is empty."

            return (
                "Clipboard\n\n"
                f"{text}"
            )

        # ---------------------------------------
        # Clear Clipboard
        # ---------------------------------------

        if operation == "clear":

            clipboard_manager.clear()

            return "Clipboard cleared."

        # ---------------------------------------
        # Copy Text
        # ---------------------------------------

        if operation == "copy":

            if not target:

                return "Nothing to copy."

            clipboard_manager.copy(target)

            return "Copied to clipboard."

        # ---------------------------------------

        return f"Unsupported operation '{operation}'."


clipboard_service = ClipboardService()