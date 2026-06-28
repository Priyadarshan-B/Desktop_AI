from .system_info import system_monitor
from .power import power_service


class SystemService:

    def handle(self, command):

        print("\n========== System Service ==========")
        print(f"Action : {command.action}")
        print(f"Target : {command.target}")

        target = (command.target or "").lower()

        # ---------------------------------------
        # CPU
        # ---------------------------------------

        if target in ["cpu", "processor"]:

            cpu = system_monitor.cpu()

            return (
                f"CPU Usage: {cpu['usage']}%\n"
                f"Cores: {cpu['cores']}\n"
                f"Frequency: {cpu['frequency']} MHz"
            )

        # ---------------------------------------
        # RAM
        # ---------------------------------------

        if target in ["ram", "memory"]:

            ram = system_monitor.ram()

            return (
                f"RAM Usage: {ram['percent']}%\n"
                f"{ram['used']} GB / {ram['total']} GB"
            )

        # ---------------------------------------
        # Battery
        # ---------------------------------------

        if target == "battery":

            battery = system_monitor.battery()

            if battery is None:
                return "Battery information unavailable."

            return (
                f"Battery: {battery['percent']}%\n"
                f"Charging: {'Yes' if battery['charging'] else 'No'}"
            )

        # ---------------------------------------
        # Disk
        # ---------------------------------------

        if target in ["disk", "storage"]:

            disk = system_monitor.disk()

            return (
                f"Disk Usage: {disk['percent']}%\n"
                f"{disk['used']} GB / {disk['total']} GB"
            )

        # ---------------------------------------
        # System Status
        # ---------------------------------------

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
                f"🖥️ System : {system['platform']}\n"
                f"💻 CPU    : {cpu['usage']}%\n"
                f"🧠 RAM    : {ram['percent']}%\n"
                f"💾 Disk   : {disk['percent']}%"
            )

            if battery:

                report += (
                    f"\n🔋 Battery: {battery['percent']}%"
                )

            return report

        # ---------------------------------------
        # Power Commands
        # ---------------------------------------

        if command.action == "shutdown":

            return power_service.shutdown()

        if command.action == "restart":

            return power_service.restart()

        if command.action == "lock":

            return power_service.lock()

        return None


system_service = SystemService()