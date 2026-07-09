import sys
from pathlib import Path

sys.path.append(
    str(Path(__file__).resolve().parents[1])
)

import app.services.capabilities.register_capabilities

from app.services.capabilities.capability_router import (
    capability_router,
)

from app.config import APPLICATIONS


print(

    capability_router.execute(

        capability="application",

        operation="open",

        entity=APPLICATIONS["vscode"],

    )

)