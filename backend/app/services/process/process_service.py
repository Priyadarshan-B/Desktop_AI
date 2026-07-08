from .process_manager import process_manager


class ProcessService:


    def handle(self, command):

        print("\n========== Process Service ==========")
        print(command)
        print(f"Action : {command.action}")
        print(f"Target : {command.target}")
        print(f"Intent : {command.intent}")

        action = command.action
        target = command.target

        # -------------------------------------
        # Show Running Applications
        # -------------------------------------

        if action == "list":

            apps = process_manager.running()

            response = "Running Applications\n\n"

            for i, app in enumerate(apps[:50], start=1):

                response += (
                    f"{i}. {app['name']} "
                    f"(PID: {app['pid']})\n"
                )

            return response

        # -------------------------------------
        # Kill Process
        # -------------------------------------

        if action in {

            "kill",

            "terminate",

            "end",

        }:

            if not target:

                return "No application specified."

            count = process_manager.kill(target)

            if count == 0:

                return f"No running process found for '{target}'."

            return f"Killed {count} process(es) matching '{target}'."

        return None


process_service = ProcessService()