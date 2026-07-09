import time

from .browser_actions import browser_actions


class ActionExecutor:

    def execute(self, plan):

        print("\n========== Action Executor ==========")

        results = []

        for index, step in enumerate(plan, start=1):

            action = step["action"]

            print(f"Step {index}: {action}")

            # -----------------------------------
            # WAIT
            # -----------------------------------

            if action == "wait":

                seconds = step.get("seconds", 1)

                time.sleep(seconds)

                results.append(
                    f"Waited {seconds}s"
                )

            # -----------------------------------
            # GOOGLE
            # -----------------------------------

            elif action == "google":

                browser_actions.google(
                    step["query"]
                )

                results.append("Google")

            # -----------------------------------

            elif action == "youtube":

                browser_actions.youtube(
                    step["query"]
                )

                results.append("YouTube")

            # -----------------------------------

            elif action == "github":

                browser_actions.github(
                    step["query"]
                )

                results.append("GitHub")

            else:

                print("Unknown Action:", action)

        return results


action_executor = ActionExecutor()