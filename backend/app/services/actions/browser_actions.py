import webbrowser
import urllib.parse


class BrowserActions:

    def open_url(
        self,
        url,
    ):

        webbrowser.open(url)

        return True

    # ------------------------------------

    def google(
        self,
        query,
    ):

        url = (

            "https://www.google.com/search?q="

            + urllib.parse.quote(query)

        )

        return self.open_url(url)

    # ------------------------------------

    def youtube(
        self,
        query,
    ):

        url = (

            "https://www.youtube.com/results?search_query="

            + urllib.parse.quote(query)

        )

        return self.open_url(url)

    # ------------------------------------

    def github(
        self,
        query,
    ):

        url = (

            "https://github.com/search?q="

            + urllib.parse.quote(query)

        )

        return self.open_url(url)


browser_actions = BrowserActions()