import json

from app.core.paths import CONFIG_DIR

APPLICATIONS_FILE = CONFIG_DIR / "applications.json"

with open(
    APPLICATIONS_FILE,
    "r",
    encoding="utf-8",
) as f:
    APPLICATIONS = json.load(f)