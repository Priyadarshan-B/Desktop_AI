from app.core.execution.service import Service

from .workspace_manager import workspace_manager


class WorkspaceService(Service):

    def execute(

        self,

        operation,

        target=None,

        entity=None,

        parameters=None,

        command=None,

    ):

        if operation == "set":

            if workspace_manager.set(target):

                return f"Workspace set to\n\n{target}"

            return "Folder not found."

        if operation == "show":

            return workspace_manager.get() or "Workspace not set."

        if operation == "clear":

            workspace_manager.clear()

            return "Workspace cleared."

        return "Unsupported operation."


workspace_service = WorkspaceService()