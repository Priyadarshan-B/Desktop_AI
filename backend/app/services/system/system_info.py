import platform
import socket
import psutil


class SystemMonitor:

    def cpu(self):

        usage = psutil.cpu_percent(interval=1)

        frequency = psutil.cpu_freq()

        return {
            "usage": usage,
            "cores": psutil.cpu_count(logical=True),
            "frequency": round(frequency.current, 0) if frequency else None,
        }

    def ram(self):

        memory = psutil.virtual_memory()

        return {
            "used": round(memory.used / 1024**3, 2),
            "total": round(memory.total / 1024**3, 2),
            "percent": memory.percent,
        }

    def battery(self):
        battery = psutil.sensors_battery()

        if battery is None:
            return None

        secs = battery.secsleft

        if secs in (
            psutil.POWER_TIME_UNKNOWN,
            psutil.POWER_TIME_UNLIMITED,
        ):
            secs = None

        return {
            "percent": round(battery.percent),
            "charging": battery.power_plugged,
            "seconds_left": secs,
        }

    def disk(self):

        disk = psutil.disk_usage("/")

        return {
            "used": round(disk.used / 1024**3, 2),
            "total": round(disk.total / 1024**3, 2),
            "percent": disk.percent,
        }

    def network(self):

        return psutil.net_if_addrs()

    def system(self):
        uname = platform.uname()

        return {
            "hostname": uname.node,
            "platform": f"{uname.system} {uname.release}",
            "processor": uname.processor,
            "architecture": platform.machine(),
            "python": platform.python_version(),
        }


system_monitor = SystemMonitor()