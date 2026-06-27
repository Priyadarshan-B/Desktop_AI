import json


def extract_tool(response: str):

    try:

        data = json.loads(response)

        if "tool" in data:

            return data

    except Exception:

        return None

    return None