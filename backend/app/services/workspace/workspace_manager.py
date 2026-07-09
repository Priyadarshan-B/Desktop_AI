from pathlib import Path


class WorkspaceManager:

    def __init__(self):

        self.current = None

    def set(self, path):

        path = Path(path).expanduser()

        if not path.exists():

            return False

        self.current = str(path)

        return True

    def get(self):

        return self.current

    def clear(self):

        self.current = None


workspace_manager = WorkspaceManager()