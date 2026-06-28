class Normalizer:

    def normalize(self, text: str) -> str:

        text = text.lower().strip()

        replacements = {

            # VS Code
            "vs code": "vscode",
            "visual studio code": "vscode",
            "visual studio": "vscode",
            "vs": "vscode",
            "editor": "vscode",
            "ide": "vscode",

            # CMD
            "command prompt": "cmd",
            "terminal": "cmd",
            "console": "cmd",

            # PowerShell
            "power shell": "powershell",
            "ps": "powershell",

            # Explorer
            "file explorer": "explorer",
            "explorer": "explorer",

        }

        for old, new in replacements.items():

            text = text.replace(old, new)

        return text


normalizer = Normalizer()