import psutil


class ProcessManager:

    # Windows processes we don't want to show
    IGNORE = {

        "conhost.exe",
        "backgroundtaskhost.exe",
        "audiodg.exe",
        "aggregatorhost.exe",
        "runtimebroker.exe",
        "svchost.exe",
        "searchhost.exe",
        "searchindexer.exe",
        "ctfmon.exe",
        "registry",
        "system",
        "idle",
        "fontdrvhost.exe",
        "dllhost.exe",
        "taskhostw.exe",
        "sihost.exe",
        "smartscreen.exe",
        "wudfhost.exe",
        "applicationframehost.exe",
        "widgets.exe",
        "lockapp.exe",
        "textinputhost.exe",
        "bravecrashhandler.exe",
        "bravecrashhandler64.exe",
    }

    def running(self):

        applications = {}

        for process in psutil.process_iter(

            ["pid", "name"]

        ):

            try:

                name = process.info["name"]

                if not name:
                    continue

                lower = name.lower()

                if lower in self.IGNORE:
                    continue

                # Keep only one entry per application
                if lower not in applications:

                    applications[lower] = {

                        "pid": process.info["pid"],

                        "name": name,

                    }

            except (

                psutil.NoSuchProcess,

                psutil.AccessDenied,

            ):

                continue

        apps = list(applications.values())

        apps.sort(

            key=lambda x: x["name"].lower()

        )

        return apps

    def kill(
        self,
        name: str,
    ):

        name = name.lower().strip()

        if not name.endswith(".exe"):

            name += ".exe"

        killed = 0

        for process in psutil.process_iter(
            ["pid", "name"]
        ):

            try:

                process_name = process.info["name"]

                if not process_name:
                    continue

                process_name = process_name.lower()

                if process_name == name:

                    process.kill()

                    killed += 1

            except (

                psutil.NoSuchProcess,
                psutil.AccessDenied,
                psutil.ZombieProcess,

            ):

                continue

        if killed:

            return f"Closed {killed} process(es)."

        return f"No running process found for '{name}'."


process_manager = ProcessManager()