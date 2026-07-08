import re


class RuleEngine:

    RULES = {

        # ==================================================
        # Applications
        # ==================================================

        "vscode": [

            "code",
            "coding",
            "program",
            "programming",
            "python",
            "java",
            "javascript",
            "editor",
            "ide",
            "develop",
            "development",
            "software",
            "project",

        ],

        "chrome": [

            "browser",
            "internet",
            "browse",
            "website",
            "web",

        ],

        "spotify": [

            "music",
            "song",
            "songs",
            "playlist",
            "audio",
            "listen",

        ],

        # ==================================================
        # Websites
        # ==================================================

        "youtube": [

            "video",
            "videos",
            "watch",
            "movie",
            "movies",
            "stream",

        ],

        "github": [

            "repository",
            "repo",
            "git",

        ],

        "gmail": [

            "mail",
            "email",
            "inbox",

        ],

        # ==================================================
        # Services / Modules
        # ==================================================

        "process": [

            "process",
            "processes",
            "task",
            "tasks",
            "running",
            "application",
            "applications",

        ],

        "window": [

            "window",
            "windows",
            "minimize",
            "maximize",
            "restore",
            "focus",
            "switch",

        ],

        "clipboard": [

            "clipboard",
            "copy",
            "paste",

        ],

        "volume": [

            "volume",
            "mute",
            "unmute",
            "sound",
            "speaker",
            "audio",

        ],

        "brightness": [

            "brightness",
            "screen",
            "display",
            "dim",

        ],

        "screenshot": [

            "screenshot",
            "capture",
            "screen capture",
            "snapshot",
        ],
        "ocr": [
            "ocr",
            "read",
            "extract",
            "text",
            "screen text",
            "read screen",
            "scan",
        ],
        "vision": [

            "screen",
            "error",
            "explain",
            "analyze",
            "analyse",
            "summary",
            "summarize",
            "read screen",
        ],

    }

    def resolve(
        self,
        text: str,
    ):

        text = text.lower()

        words = re.findall(
            r"\b[\w]+\b",
            text,
        )

        scores = {}

        for entity, keywords in self.RULES.items():

            score = 0

            for keyword in keywords:

                keyword_words = keyword.split()

                if len(keyword_words) == 1:

                    if keyword in words:

                        score += 1

                else:

                    if keyword in text:

                        score += len(keyword_words)

            scores[entity] = score

        best_entity = None
        best_score = 0

        for entity, score in scores.items():

            if score > best_score:

                best_score = score
                best_entity = entity

        if best_score == 0:

            return None

        print("\n========== Rule Engine ==========")

        for entity, score in scores.items():

            if score:

                print(f"{entity:<12} -> {score}")

        print(f"Winner : {best_entity}")

        return best_entity


rule_engine = RuleEngine()