import re


class TextCleaner:

    REMOVE_PHRASES = [

        "can you",

        "could you",

        "would you",

        "please",

        "for me",

        "i want to",

        "i need to",

        "help me",

        "kindly",

    ]

    def clean(
        self,
        text: str,
    ):

        text = text.lower()

        for phrase in self.REMOVE_PHRASES:

            text = text.replace(
                phrase,
                ""
            )

        text = re.sub(
            r"[^\w\s]",
            "",
            text,
        )

        text = " ".join(
            text.split()
        )

        return text


text_cleaner = TextCleaner()