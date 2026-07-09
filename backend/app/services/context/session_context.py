from dataclasses import dataclass


@dataclass
class SessionContext:

    last_application: dict | None = None

    last_browser: dict | None = None

    last_file: dict | None = None

    last_window: dict | None = None

    last_clipboard: str | None = None

    last_screenshot: str | None = None

    last_ocr: str | None = None