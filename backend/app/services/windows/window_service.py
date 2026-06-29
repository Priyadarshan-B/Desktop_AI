from .window_manager import window_manager


class WindowService:

    def handle(self, command):

        print("\n========== Window Service ==========")
        print(command)

        action = command.action
        target = command.target

        if not target:
            return "No application specified."

        if action == "minimize":

            if window_manager.minimize(target):
                return f"Minimized {target.title()}."

            return f"Window '{target}' not found."

        if action == "maximize":

            if window_manager.maximize(target):
                return f"Maximized {target.title()}."

            return f"Window '{target}' not found."

        if action == "restore":

            if window_manager.restore(target):
                return f"Restored {target.title()}."

            return f"Window '{target}' not found."

        if action == "switch":

            if window_manager.activate(target):
                return f"Switched to {target.title()}."

            return f"Window '{target}' not found."

        if action == "close":

            if window_manager.close(target):
                return f"Closed {target.title()}."

            return f"Window '{target}' not found."

        return None


window_service = WindowService()