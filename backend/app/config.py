import json

from app.core.paths import CONFIG_DIR


def load_json(filename: str):

    file_path = CONFIG_DIR / filename

    if not file_path.exists():
        raise FileNotFoundError(
            f"Configuration file not found: {file_path}"
        )

    with open(
        file_path,
        "r",
        encoding="utf-8",
    ) as f:

        return json.load(f)


APPLICATIONS = load_json(
    "applications.json"
)

WEBSITES = load_json(
    "websites.json"
)

SERVICES = load_json(
    "services.json"
)