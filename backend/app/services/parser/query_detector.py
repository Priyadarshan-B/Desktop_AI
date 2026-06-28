class QueryDetector:

    def detect(
        self,
        text: str,
        action: str | None,
    ):

        if action != "search":

            return None

        text = text.lower()

        if " for " in text:

            return text.split(
                " for ",
                1,
            )[1].strip()

        words = text.split()

        if len(words) <= 1:

            return None

        if words[1] in {

            "google",
            "youtube",

        }:

            return " ".join(
                words[2:]
            ).strip()

        return " ".join(
            words[1:]
        ).strip()


query_detector = QueryDetector()