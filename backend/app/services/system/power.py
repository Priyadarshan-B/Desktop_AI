import os


class PowerService:

    def shutdown(self):

        os.system("shutdown /s /t 0")

        return "Shutting down."

    def restart(self):

        os.system("shutdown /r /t 0")

        return "Restarting."

    def lock(self):

        os.system("rundll32.exe user32.dll,LockWorkStation")

        return "Locking computer."


power_service = PowerService()