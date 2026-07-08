from app.config import APPLICATIONS
from app.config import WEBSITES
from app.config import SERVICES

from .fuzzy_matcher import fuzzy_matcher
from .rule_engine import rule_engine


class EntityResolver:

    def resolve(self, target: str):

        if not target:
            return None

        target = target.lower().strip()

        print("\n========== Entity Resolver ==========")

        # =====================================
        # EXACT MATCH
        # =====================================

        entity = self._exact_match(target)

        if entity:

            print("Resolved by : Exact Match")

            return entity

        # =====================================
        # FUZZY MATCH
        # =====================================

        entity = self._fuzzy_match(target)

        if entity:

            print("Resolved by : Fuzzy Match")

            return entity

        # =====================================
        # RULE ENGINE
        # =====================================

        entity = self._rule_match(target)

        if entity:

            print("Resolved by : Rule Engine")

            return entity

        print("No entity resolved.")

        return None

    # ==========================================
    # EXACT MATCH
    # ==========================================

    def _exact_match(self, target):

        for name, app in APPLICATIONS.items():

            if target == name:

                return {
                    "intent": "application",
                    "name": name,
                    "data": app,
                }

            if target in app["aliases"]:

                return {
                    "intent": "application",
                    "name": name,
                    "data": app,
                }

        for name, site in WEBSITES.items():

            if target == name:

                return {
                    "intent": "browser",
                    "name": name,
                    "data": site,
                }

            if target in site["aliases"]:

                return {
                    "intent": "browser",
                    "name": name,
                    "data": site,
                }
        # =====================================
        # SERVICES
        # =====================================

        for name, service in SERVICES.items():

            if target == name:

                return {

                    "intent": service["intent"],

                    "name": name,

                    "data": service,

                }

            if target in service["aliases"]:

                return {

                    "intent": service["intent"],

                    "name": name,

                    "data": service,

                }

        return None

    # ==========================================
    # FUZZY MATCH
    # ==========================================

    def _fuzzy_match(self, target):

        candidates = {}

        for name, app in APPLICATIONS.items():

            candidates[name] = (
                "application",
                app,
            )

            for alias in app["aliases"]:

                candidates[alias] = (
                    "application",
                    app,
                    name,
                )

        for name, site in WEBSITES.items():

            candidates[name] = (
                "browser",
                site,
            )

            for alias in site["aliases"]:

                candidates[alias] = (
                    "browser",
                    site,
                    name,
                )
        for name, service in SERVICES.items():

            candidates[name] = (
                service["intent"],
                service,
            )

            for alias in service["aliases"]:

                candidates[alias] = (
                    service["intent"],
                    service,
                    name,
                )

        best = fuzzy_matcher.best_match(
            target,
            list(candidates.keys()),
        )

        if not best:

            return None

        info = candidates[best]

        if info[0] == "application":

            return {

                "intent": "application",

                "name": info[2] if len(info) == 3 else best,

                "data": info[1],

            }

        return {

            "intent": "browser",

            "name": info[2] if len(info) == 3 else best,

            "data": info[1],

        }

    # ==========================================
    # RULE ENGINE
    # ==========================================

    def _rule_match(self, text):

        entity = rule_engine.resolve(text)

        if not entity:

            return None

        if entity in APPLICATIONS:

            return {

                "intent": "application",

                "name": entity,

                "data": APPLICATIONS[entity],

            }

        if entity in WEBSITES:

            return {

                "intent": "browser",

                "name": entity,

                "data": WEBSITES[entity],

            }
        if entity in SERVICES:

            return {

                "intent": SERVICES[entity]["intent"],

                "name": entity,

                "data": SERVICES[entity],

            }

        return None


entity_resolver = EntityResolver()