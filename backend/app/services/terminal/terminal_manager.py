import subprocess
from app.services.workspace.workspace_manager import workspace_manager

class TerminalManager:

    def __init__(self):

        self.process = None

    def open(self):

        if self.process and self.process.poll() is None:

            return "Terminal already running."

        self.process = subprocess.Popen(

            "cmd",

            stdin=subprocess.PIPE,

            stdout=subprocess.PIPE,

            stderr=subprocess.PIPE,

            text=True,

            shell=True,

        )

        return "Terminal opened."

    def run(
        self,
        command,
    ):

        if not self.process or self.process.poll() is not None:

            self.open()

        cwd = workspace_manager.get()

        if cwd:

            self.process.stdin.write(f'cd /d "{cwd}"\n')

        self.process.stdin.write(command + "\n")

        self.process.stdin.flush()

        return f"Executed: {command}"

    def close(self):

        if self.process:

            self.process.stdin.write("exit\n")

            self.process.stdin.flush()

            self.process = None

            return "Terminal closed."

        return "No active terminal."


terminal_manager = TerminalManager()