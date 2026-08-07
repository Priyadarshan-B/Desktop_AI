from .system_info import system_monitor
from .power import power_service

from app.services.assistant.response_builder import response_builder


class SystemService:

    def handle(self, command):

        print("\n========== System Service ==========")
        print(f"Action : {command.action}")
        print(f"Target : {command.target}")

        target = (command.target or "").lower()

        # ---------------- CPU ----------------

        if target in ["cpu", "processor"]:

            cpu = system_monitor.cpu()

            return (
                f"Current CPU usage is {cpu['usage']}%.\n"
                f"{cpu['cores']} cores running at "
                f"{cpu['frequency']} MHz."
            )

        # ---------------- RAM ----------------

        if target in ["ram", "memory"]:

            ram = system_monitor.ram()

            return (
                f"Memory usage is {ram['percent']}%.\n"
                f"{ram['used']} GB of "
                f"{ram['total']} GB is currently in use."
            )

        # ---------------- Battery ----------------

        if target == "battery":

            battery = system_monitor.battery()

            if battery is None:
                return "Sorry, Boss. Battery information is unavailable."

            charging = (
                "charging"
                if battery["charging"]
                else "not charging"
            )

            return (
                f"Battery is at "
                f"{battery['percent']}% "
                f"and is currently {charging}."
            )

        # ---------------- Disk ----------------

        if target in ["disk", "storage"]:

            disk = system_monitor.disk()

            return (
                f"Storage usage is "
                f"{disk['percent']}%.\n"
                f"{disk['used']} GB of "
                f"{disk['total']} GB is used."
            )

        # ---------------- System Report ----------------

        if target in [
            "system",
            "system status",
            "system information",
            "health report",
        ]:

            cpu = system_monitor.cpu()
            ram = system_monitor.ram()
            disk = system_monitor.disk()
            battery = system_monitor.battery()
            system = system_monitor.system()

            report = (
                f"System Status, Boss.\n\n"
                f"Operating System : {system['platform']}\n"
                f"CPU Usage        : {cpu['usage']}%\n"
                f"Memory Usage     : {ram['percent']}%\n"
                f"Disk Usage       : {disk['percent']}%"
            )

            if battery:

                report += (
                    f"\nBattery         : "
                    f"{battery['percent']}%"
                )

            return report

        # ---------------- Power ----------------

        if command.action == "shutdown":

            return power_service.shutdown()

        if command.action == "restart":

            return power_service.restart()

        if command.action == "lock":

            return power_service.lock()

        # ---------------- Unknown ----------------

        return response_builder.failed(
            "I couldn't identify the requested system operation."
        )


system_service = SystemService()