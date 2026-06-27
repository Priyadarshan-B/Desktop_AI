from .registry import TOOLS


class ToolManager:

    def execute(self, tool_call: dict):

        tool_name = tool_call.get("tool")

        args = tool_call.get("args", {})

        tool = TOOLS.get(tool_name)

        if tool:
            return tool(**args)

        return "Unknown tool."


tool_manager = ToolManager()