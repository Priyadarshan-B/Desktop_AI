from .command_registry import command_registry
from app.services.router.intent import Intent

from app.services.applications.application_service import application_service
from app.services.system.system_service import system_service
from app.services.files.file_service import file_service
from app.services.browser.browser_service import browser_service
from app.services.windows.window_service import window_service


command_registry.register(
    Intent.APPLICATION.value,
    application_service,
)

command_registry.register(
    Intent.SYSTEM.value,
    system_service,
)

command_registry.register(
    Intent.FILE.value,
    file_service,
)

command_registry.register(
    Intent.WEB.value,
    browser_service,
)

command_registry.register(
    Intent.WINDOW.value,
    window_service,
)