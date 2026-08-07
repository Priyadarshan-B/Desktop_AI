COMMAND_KEYWORDS = {
    "open",
    "close",
    "kill",
    "restart",
    "shutdown",
    "lock",
    "copy",
    "paste",
    "delete",
    "rename",
    "move",
    "launch",
    "switch",
    "maximize",
    "minimize",
    "restore",
    "search",
    "capture",
    "read",
    "show",
}

def is_desktop_command(message: str) -> bool:
    message = message.lower().strip()

    first = message.split(" ")[0]

    return first in COMMAND_KEYWORDS