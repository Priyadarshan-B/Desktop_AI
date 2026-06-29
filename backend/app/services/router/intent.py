from enum import Enum


class Intent(Enum):

    APPLICATION = "application"
    SYSTEM = "system"
    FILE = "file"
    WEB = "web"
    AI = "ai"
    UNKNOWN = "unknown"
    WINDOW = "window"