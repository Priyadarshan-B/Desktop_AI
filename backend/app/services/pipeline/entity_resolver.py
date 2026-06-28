from app.config import APPLICATIONS
from app.config import WEBSITES


class EntityResolver:

    def resolve(self, command):

        target = command.target

        if not target:
            return command

        target = target.lower().strip()

        # -----------------------
        # Applications
        # -----------------------

        for name, app in APPLICATIONS.items():

            aliases = app.get("aliases", [])

            if target == name.lower():

                command.intent = "application"

                command.entity = app

                command.target = name

                return command

            for alias in aliases:

                if target == alias.lower():

                    command.intent = "application"

                    command.entity = app

                    command.target = name

                    return command

        # -----------------------
        # Websites
        # -----------------------

        for name, website in WEBSITES.items():

            aliases = website.get("aliases", [])

            if target == name.lower():

                command.intent = "web"

                command.entity = website

                command.target = name

                return command

            for alias in aliases:

                if target == alias.lower():

                    command.intent = "web"

                    command.entity = website

                    command.target = name

                    return command

        return command


entity_resolver = EntityResolver()