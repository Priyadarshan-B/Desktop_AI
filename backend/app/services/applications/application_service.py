import os
import subprocess

from app.services.capabilities.base import Capability
from app.services.windows.window_manager import window_manager
from app.services.process.process_manager import process_manager


class ApplicationService(Capability):

    def execute(
        self,
        operation,
        **kwargs,
    ):

        app = kwargs["entity"]

        if operation == "open":

            path = app["path"]

            if not os.path.exists(path):

                return "Executable not found."

            subprocess.Popen([path])

            return "Application opened."

        # -------------------------

        elif operation == "close":

            title = app.get("window")

            if not title:

                return "No window title."

            if window_manager.close(title):

                return "Application closed."

            return "Window not found."

        # -------------------------

        elif operation == "restart":

            title = app.get("window")

            if title:

                window_manager.close(title)

            subprocess.Popen([app["path"]])

            return "Application restarted."

        # -------------------------

        elif operation == "kill":

            process = app.get("process")

            if not process:

                return "No process configured."

            killed = process_manager.kill(process)

            return f"Killed {killed} process(es)."

        return "Unsupported operation."


application_service = ApplicationService()