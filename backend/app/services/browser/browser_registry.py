from app.config import WEBSITES


class BrowserRegistry:

    def find(self, text: str):

        text = text.lower().strip()

        for name, website in WEBSITES.items():

            aliases = website.get(
                "aliases",
                [],
            )

            if name.lower() in text:

                return name

            for alias in aliases:

                if alias.lower() in text:

                    return name

        return None

    def get(self, name: str):

        return WEBSITES.get(name)


browser_registry = BrowserRegistry()