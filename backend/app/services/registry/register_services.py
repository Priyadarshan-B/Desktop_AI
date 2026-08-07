from .command_registry import command_registry

from app.services.applications.application_service import application_service
from app.services.browser.browser_service import browser_service
from app.services.system.system_service import system_service
from app.services.files.file_service import file_service
from app.services.windows.window_service import window_service
from app.services.process.process_service import process_service
from app.services.clipboard.clipboard_service import clipboard_service
from app.services.screenshot.screenshot_service import screenshot_service
from app.services.ocr.ocr_service import ocr_service
from app.services.vision.vision_service import vision_service
from app.services.terminal.terminal_service import terminal_service
from app.services.memory.memory_service import memory_service

command_registry.register("application", application_service)
command_registry.register("browser", browser_service)
command_registry.register("system", system_service)
command_registry.register("file", file_service)
command_registry.register("window", window_service)
command_registry.register("process", process_service)
command_registry.register("clipboard", clipboard_service)
command_registry.register("screenshot", screenshot_service)
command_registry.register("ocr", ocr_service)
command_registry.register("vision", vision_service)
command_registry.register(
    "terminal",
    terminal_service,
)
command_registry.register(
    "memory",
    memory_service,
)