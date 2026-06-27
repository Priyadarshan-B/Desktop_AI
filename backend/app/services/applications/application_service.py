from app.config import APPLICATIONS
from .application_registry import application_registry

import subprocess
import os


class ApplicationService:

    def handle(self, message: str):

        print("Incoming Message:", message)

        app_name = application_registry.find(message)

        print("Matched App:", app_name)

        if app_name is None:
            return None

        application = APPLICATIONS[app_name]

        print("Application:", application)

        path = application["path"]

        print("Path:", path)

        if path.endswith(".exe"):

            if not os.path.exists(path):
                return f"{app_name} executable not found."

        subprocess.Popen([path])

        return f"Opening {app_name.title()}."


application_service = ApplicationService()