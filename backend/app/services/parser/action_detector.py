class ActionDetector:

    ACTION_MAP = {


        "open": "open",
        "launch": "open",
        "start": "open",
        "run": "open",

        "play": "open",
        "watch": "open",
        "browse": "open",

        "search": "search",
        "google": "search",


        "find": "find",
        "locate": "find",


        "shutdown": "shutdown",
        "restart": "restart",
        "lock": "lock",


        "close": "close",
        "stop": "stop",

        "minimize": "minimize",
        "maximize": "maximize",
        "restore": "restore",
        "switch": "switch",
        "focus": "switch",

    }

    def detect(self, text: str):

        words = text.lower().split()

        for word in words:

            if word in self.ACTION_MAP:

                return self.ACTION_MAP[word]

        return None


action_detector = ActionDetector()