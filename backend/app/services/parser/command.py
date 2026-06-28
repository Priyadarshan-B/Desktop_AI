from dataclasses import dataclass, field


@dataclass
class Command:

    # Original user sentence
    original: str

    # Cleaned / normalized sentence
    normalized: str = ""

    # Canonical action
    action: str | None = None

    # Resolved target
    target: str | None = None

    # application / browser / system / file
    intent: str | None = None

    # Complete entity information
    entity: dict | None = None

    # Search query
    query: str | None = None

    # Extra information
    parameters: dict = field(default_factory=dict)