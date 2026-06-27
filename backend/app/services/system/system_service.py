from .system_info import system_monitor
from .power import power_service


class SystemService:

    def handle(self, message: str):

        text = message.lower()

        if "cpu" in text:

            cpu = system_monitor.cpu()

            return (
                f"CPU Usage: {cpu['usage']}%\n"
                f"Cores: {cpu['cores']}\n"
                f"Frequency: {cpu['frequency']} MHz"
            )

        if "ram" in text or "memory" in text:

            ram = system_monitor.ram()

            return (
                f"RAM Usage: {ram['percent']}%\n"
                f"{ram['used']} GB / {ram['total']} GB"
            )

        if "battery" in text:

            battery = system_monitor.battery()

            if battery is None:
                return "Battery information unavailable."

            return (
                f"Battery: {battery['percent']}%\n"
                f"Charging: {'Yes' if battery['charging'] else 'No'}"
            )

        if "disk" in text or "storage" in text:

            disk = system_monitor.disk()

            return (
                f"Disk Usage: {disk['percent']}%\n"
                f"{disk['used']} GB / {disk['total']} GB"
            )

        if (
            "system status" in text
            or "system information" in text
            or "health report" in text
        ):

            cpu = system_monitor.cpu()
            ram = system_monitor.ram()
            disk = system_monitor.disk()
            battery = system_monitor.battery()
            system = system_monitor.system()

            report = (
                f"🖥️ System: {system['platform']}\n"
                f"💻 CPU: {cpu['usage']}%\n"
                f"🧠 RAM: {ram['percent']}%\n"
                f"💾 Disk: {disk['percent']}%"
            )

            if battery:
                report += f"\n🔋 Battery: {battery['percent']}%"

            return report

        if "shutdown" in text:
            return power_service.shutdown()

        if "restart" in text:
            return power_service.restart()

        if "lock" in text:
            return power_service.lock()

        return None


system_service = SystemService()