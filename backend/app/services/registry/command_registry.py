class CommandRegistry:

    def __init__(self):

        self.commands = {}

    def register(

        self,

        category: str,

        service,

    ):

        self.commands[category] = service

    def get(

        self,

        category: str,

    ):

        return self.commands.get(category)


command_registry = CommandRegistry()