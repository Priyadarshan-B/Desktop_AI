import os


class FileOpen:

    def open(self, path: str):

        os.startfile(path)

        return f"Opened:\n{path}"


file_open = FileOpen()