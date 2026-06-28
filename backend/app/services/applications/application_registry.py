from app.config import APPLICATIONS


class ApplicationRegistry:

    def find(self, text: str):

        text = text.lower().strip()

        for app_name, app in APPLICATIONS.items():

            aliases = app.get("aliases", [])

            for alias in aliases:

                if alias.lower() in text:

                    return app_name

        return None


application_registry = ApplicationRegistry()