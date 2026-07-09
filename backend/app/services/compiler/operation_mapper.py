class OperationMapper:

    OPERATIONS = {

        # Application
        "launch": "open",
        "start": "open",
        "run": "open",

        "quit": "close",
        "exit": "close",
        "stop": "close",

        # Browser
        "browse": "open",
        "visit": "open",

        "find": "search",
        "lookup": "search",

        # Window
        "focus": "switch",
        "activate": "switch",

        # Process
        "terminate": "kill",
        "end": "kill",

        # Screenshot
        "capture": "capture",

    }

    def resolve(
        self,
        operation,
    ):

        if not operation:

            return None

        operation = operation.lower()

        return self.OPERATIONS.get(

            operation,

            operation,

        )


operation_mapper = OperationMapper()