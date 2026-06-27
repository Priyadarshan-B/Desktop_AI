import subprocess
import os

from app.config import APPLICATIONS


class SystemTools:

    def open_application(self, app_name: str):

        application = APPLICATIONS.get(app_name)

        if application is None:
            return f"{app_name} is not configured."

        if application.endswith(".exe"):

            if not os.path.exists(application):
                return f"{application} not found."

        subprocess.Popen([application])

        return f"Opening {app_name}."

    def open_vscode(self):

        return self.open_application("vscode")

    def open_cmd(self):

        return self.open_application("cmd")

    def open_powershell(self):

        return self.open_application("powershell")

    def open_explorer(self):

        subprocess.Popen(["explorer"])

        return "Opening File Explorer."


system_tools = SystemTools()