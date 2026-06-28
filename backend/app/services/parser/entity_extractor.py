from app.services.parser.action_detector import action_detector


class EntityExtractor:

    STOP_WORDS = {

        "a",
        "an",
        "the",

        "can",
        "could",
        "would",
        "will",

        "you",
        "me",
        "my",
        "your",

        "please",

        "to",
        "for",
        "of",
        "in",
        "on",
        "at",
        "with",

        "some",

        "i",
        "need",
        "want",

    }

    def extract(
        self,
        text: str,
    ):

        text = text.lower().strip()

        words = text.split()

        # -----------------------------
        # Remove detected action
        # -----------------------------

        action = action_detector.detect(text)

        if action:

            canonical = action

            aliases = [

                word

                for word, mapped in action_detector.ACTION_MAP.items()

                if mapped == canonical

            ]

            if words and words[0] in aliases:

                words = words[1:]

        # -----------------------------
        # Remove stop words
        # -----------------------------

        result = [

            word

            for word in words

            if word not in self.STOP_WORDS

        ]

        if not result:

            return None

        return " ".join(result)


entity_extractor = EntityExtractor()