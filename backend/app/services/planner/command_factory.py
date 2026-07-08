from copy import deepcopy


class CommandFactory:

    def clone(
        self,
        command,
    ):

        return deepcopy(command)


command_factory = CommandFactory()