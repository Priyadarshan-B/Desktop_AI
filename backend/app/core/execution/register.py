from .registry import service_registry

from app.services.applications.application_service import application_service
from app.services.browser.browser_service import browser_service
from app.services.windows.window_service import window_service
from app.services.process.process_service import process_service
from app.services.clipboard.clipboard_service import clipboard_service
from app.services.screenshot.screenshot_service import screenshot_service
from app.services.ocr.ocr_service import ocr_service
from app.services.vision.vision_service import vision_service
from app.services.terminal.terminal_service import terminal_service
from app.services.workspace.workspace_service import workspace_service
from app.services.voice.voice_service import voice_service


service_registry.register(
    "application",
    application_service,
)

service_registry.register(
    "browser",
    browser_service,
)

service_registry.register(
    "window",
    window_service,
)

service_registry.register(
    "process",
    process_service,
)

service_registry.register(
    "clipboard",
    clipboard_service,
)

service_registry.register(
    "screenshot",
    screenshot_service,
)

service_registry.register(
    "ocr",
    ocr_service,
)

service_registry.register(
    "vision",
    vision_service,
)

service_registry.register(
    "terminal",
    terminal_service,
)

service_registry.register(
    "workspace",
    workspace_service,
)

service_registry.register(
    "voice",
    voice_service,
)
