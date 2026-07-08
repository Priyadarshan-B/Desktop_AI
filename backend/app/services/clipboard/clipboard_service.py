from .clipboard_manager import clipboard_manager


class ClipboardService:

    def handle(self, command):

        print("\n========== Clipboard Service ==========")
        print(command)

        action = command.action
        target = command.target

        # -------------------------------
        # Show Clipboard
        # -------------------------------

        if action == "show":

            text = clipboard_manager.paste()

            if not text:

                return "Clipboard is empty."

            return (
                "📋 Clipboard\n\n"
                f"{text}"
            )

        # -------------------------------
        # Clear Clipboard
        # -------------------------------

        if action == "clear":

            clipboard_manager.clear()

            return "Clipboard cleared."

        # -------------------------------
        # Copy Text
        # -------------------------------

        if action == "copy":

            if not target:

                return "Nothing to copy."

            clipboard_manager.copy(target)

            return f"Copied:\n\n{target}"

        return None


clipboard_service = ClipboardService()