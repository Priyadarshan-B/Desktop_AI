from dataclasses import dataclass, field

from app.services.parser.command import Command


@dataclass
class ExecutionPlan:

    commands: list[Command] = field(default_factory=list)