from app.config import APPLICATIONS
from app.config import WEBSITES

from .fuzzy_matcher import fuzzy_matcher


class EntityRegistry:

    def resolve(self, target: str):

        if not target:
            return None

        target = target.lower().strip()

        # ---------------------------------------
        # Applications
        # ---------------------------------------

        app_names = []

        for name, app in APPLICATIONS.items():

            app_names.append(name)

            app_names.extend(
                app.get("aliases", [])
            )

        best = fuzzy_matcher.best_match(
            target,
            app_names,
        )

        if best:

            for name, app in APPLICATIONS.items():

                if (
                    best == name
                    or best in app.get("aliases", [])
                ):

                    print(f"Fuzzy Application Match : {best} -> {name}")

                    return {
                        "intent": "application",
                        "name": name,
                        "data": app,
                    }

        # ---------------------------------------
        # Websites
        # ---------------------------------------

        website_names = []

        for name, site in WEBSITES.items():

            website_names.append(name)

            website_names.extend(
                site.get("aliases", [])
            )

        best = fuzzy_matcher.best_match(
            target,
            website_names,
        )

        if best:

            for name, site in WEBSITES.items():

                if (
                    best == name
                    or best in site.get("aliases", [])
                ):

                    print(f"Fuzzy Website Match : {best} -> {name}")

                    return {
                        "intent": "browser",
                        "name": name,
                        "data": site,
                    }

        return None


entity_registry = EntityRegistry()