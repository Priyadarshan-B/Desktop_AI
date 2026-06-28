import webbrowser
from urllib.parse import quote


class BrowserService:

    def handle(self, command):

        print("\n========== Browser Service ==========")
        print(f"Action : {command.action}")
        print(f"Target : {command.target}")

        # ---------------------------------------
        # OPEN WEBSITE
        # ---------------------------------------

        if command.action == "open":

            if command.entity:

                url = command.entity["url"]

                print(f"Opening : {url}")

                webbrowser.open(url)

                return f"Opening {command.target.title()}."

            # Fallback for direct URLs
            target = command.target or ""

            if target.startswith("http"):

                webbrowser.open(target)

                return f"Opening {target}."

            if "." in target:

                url = f"https://{target}"

                webbrowser.open(url)

                return f"Opening {target}."

            return "Website not found."

        # ---------------------------------------
        # GOOGLE SEARCH
        # ---------------------------------------

        if command.action == "search":

            provider = command.target or "google"

            query = command.query

            if not query:

                return "Please provide something to search."

            if provider == "google":

                url = (
                    "https://www.google.com/search?q="
                    f"{quote(query)}"
                )

                print(f"Google Search : {query}")

                webbrowser.open(url)

                return f"Searching Google for '{query}'."

            if provider == "youtube":

                url = (
                    "https://www.youtube.com/results?"
                    f"search_query={quote(query)}"
                )

                print(f"YouTube Search : {query}")

                webbrowser.open(url)

                return f"Searching YouTube for '{query}'."

        return None


browser_service = BrowserService()