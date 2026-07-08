import pyperclip


class ClipboardManager:

    def copy(
        self,
        text: str,
    ):

        pyperclip.copy(text)

        return True

    def paste(self):

        return pyperclip.paste()

    def clear(self):

        pyperclip.copy("")

        return True


clipboard_manager = ClipboardManager()