import asyncio
import json
from collections import deque
from datetime import datetime

from app.core.websocket_manager import websocket_manager


class EventBus:

    def __init__(self):
        self.events = deque(maxlen=200)

    def publish(
        self,
        title,
        description="",
        level="info",
    ):

        # Convert objects to readable text
        if isinstance(description, dict):

            lines = []

            if "step" in description:
                lines.append(f"Step : {description['step']}")

            if "total" in description:
                lines.append(f"Total : {description['total']}")

            if "service" in description:
                lines.append(f"Service : {description['service']}")

            if "action" in description:
                lines.append(f"Action : {description['action']}")

            if "target" in description:
                lines.append(f"Target : {description['target']}")

            if "result" in description:
                lines.append(f"Result : {description['result']}")

            description = "\n".join(lines)

        elif not isinstance(description, str):
            description = json.dumps(description, indent=2)

        event = {
            "id": datetime.now().timestamp(),
            "title": str(title),
            "description": description,
            "level": level,
            "created_at": datetime.now().strftime("%H:%M:%S"),
        }

        self.events.appendleft(event)

        try:
            loop = asyncio.get_running_loop()

            loop.create_task(
                websocket_manager.broadcast(event)
            )

        except RuntimeError:
            pass

    def recent(self):
        return list(self.events)


event_bus = EventBus()