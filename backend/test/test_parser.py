from app.services.parser.command_parser import command_parser

tests = [

    "Open VS",

    "Search Google for Python",

    "Search Python decorators",

    "Search YouTube for AI",

    "Find report.pdf",

    "Shutdown",

]

for test in tests:

    print("-" * 50)

    print(command_parser.parse(test))