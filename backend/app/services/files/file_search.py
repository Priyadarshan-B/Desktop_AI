from pathlib import Path


SEARCH_PATHS = [

    Path.home() / "Desktop",

    Path.home() / "Documents",

    Path.home() / "Downloads",

]


class FileSearch:

    def find(self, keyword: str):

        keyword = keyword.lower()

        results = []

        for root in SEARCH_PATHS:

            if not root.exists():
                continue

            for file in root.rglob("*"):

                if keyword in file.name.lower():

                    results.append(str(file))

        return results


file_search = FileSearch()