import pyperclip


class ClipboardService:

    def copy(self, text):

        pyperclip.copy(text)

        return "Copied."

    def paste(self):

        return pyperclip.paste()


clipboard_service = ClipboardService()