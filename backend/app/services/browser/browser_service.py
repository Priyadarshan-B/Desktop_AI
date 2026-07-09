import webbrowser
from urllib.parse import quote

from app.core.execution.service import Service


class BrowserService(Service):

    def execute(
        self,
        operation,
        target=None,
        entity=None,
        parameters=None,
        command=None,
    ):

        print("\n========== Browser Service ==========")
        print(f"Operation : {operation}")
        print(f"Target    : {target}")

        parameters = parameters or {}

        # ---------------------------------------
        # OPEN WEBSITE
        # ---------------------------------------

        if operation == "open":

            if entity:

                url = entity.get("url")

                if url:

                    print(f"Opening : {url}")

                    webbrowser.open(url)

                    return f"Opening {target.title()}."

            if target:

                if target.startswith("http"):

                    webbrowser.open(target)

                    return f"Opening {target}."

                if "." in target:

                    url = f"https://{target}"

                    webbrowser.open(url)

                    return f"Opening {target}."

            return "Website not found."

        # ---------------------------------------
        # SEARCH
        # ---------------------------------------

        if operation == "search":

            provider = target or "google"

            query = None

            if command:

                query = command.query

            if not query:

                query = parameters.get("query")

            if not query:

                return "Please provide something to search."

            providers = {

                "google":
                    "https://www.google.com/search?q={}",

                "youtube":
                    "https://www.youtube.com/results?search_query={}",

                "github":
                    "https://github.com/search?q={}",

                "gmail":
                    "https://mail.google.com/",

            }

            if provider == "gmail":

                webbrowser.open(providers["gmail"])

                return "Opening Gmail."

            url = providers.get(provider)

            if not url:

                return f"Unknown search provider '{provider}'."

            webbrowser.open(

                url.format(

                    quote(query)

                )

            )

            return (

                f"Searching {provider.title()} "

                f"for '{query}'."

            )

        return None


browser_service = BrowserService()