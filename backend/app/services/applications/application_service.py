import os
import subprocess


class ApplicationService:

    def handle(self, command):

        print("\n========== Application Service ==========")
        print(f"Target : {command.target}")

        # ---------------------------------------
        # Entity must already be resolved
        # ---------------------------------------

        if not command.entity:

            print("No resolved application entity.")

            return None

        path = command.entity["path"]

        print(f"Executable : {path}")

        if path.endswith(".exe"):

            if not os.path.exists(path):

                return (
                    f"Executable not found:\n\n"
                    f"{path}"
                )

        try:

            subprocess.Popen([path])

            return (
                f"Opening {command.target.title()}."
            )

        except Exception as e:

            return (
                f"Failed to launch "
                f"{command.target}.\n\n"
                f"{e}"
            )


application_service = ApplicationService()