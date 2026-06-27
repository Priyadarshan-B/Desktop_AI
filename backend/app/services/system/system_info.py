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

        return {
            "percent": battery.percent,
            "charging": battery.power_plugged,
            "seconds_left": battery.secsleft,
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

        return {
            "hostname": socket.gethostname(),
            "platform": platform.platform(),
            "processor": platform.processor(),
        }


system_monitor = SystemMonitor()