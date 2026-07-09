from enum import Enum


class Intent(Enum):

    APPLICATION = "application"
    SYSTEM = "system"
    FILE = "file"
    WEB = "web"
    AI = "ai"
    UNKNOWN = "unknown"
    WINDOW = "window"
    PROCESS = "process"
    CLIPBOARD = "clipboard"
    VOLUME = "volume"
    BRIGHTNESS = "brightness"
    SCREENSHOT = "screenshot"
    OCR = "ocr"
    VISION = "vision"
    TERMINAL = "terminal"