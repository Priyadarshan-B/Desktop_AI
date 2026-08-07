import random


class ResponseBuilder:

    def __init__(self):

        self.confirmations = [
            "Done, Boss.",
            "Completed.",
            "Certainly, Priyan.",
            "Working on it.",
            "Right away.",
            "Consider it done.",
        ]

    def success(
        self,
        message: str,
    ) -> str:

        return message

    def failed(
        self,
        reason: str,
    ) -> str:

        return f"I couldn't complete the task. {reason}"

    def application_opened(
        self,
        app: str,
    ) -> str:

        return f"Opening {app}, Boss."

    def browser_search(
        self,
        query: str,
    ) -> str:

        return f"Searching the web for {query}."

    def screenshot_taken(self) -> str:

        return "Screenshot captured successfully."

    def terminal_opened(self) -> str:

        return "Opening Terminal."

    def folder_opened(
        self,
        folder: str,
    ) -> str:

        return f"Opening {folder}."

    def copied(self) -> str:

        return "Copied to clipboard."

    def deleted(
        self,
        item: str,
    ) -> str:

        return f"{item} has been deleted."

    def generic(self) -> str:

        return random.choice(
            self.confirmations
        )
response_builder = ResponseBuilder()