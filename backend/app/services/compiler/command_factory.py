from app.services.parser.command import Command


class CommandFactory:

    def create(self, task):

        return Command(

            original=task.get("original", ""),

            normalized=task.get("original", "").lower(),

            action=task.get("operation"),

            target=task.get("target"),

            intent=task.get("service"),

            entity=None,

            query=task.get("query"),

            parameters=task.get(

                "parameters",

                {},

            ),

        )


command_factory = CommandFactory()