import sys
from pathlib import Path

sys.path.append(
    str(Path(__file__).resolve().parents[1])
)
from app.services.process.process_manager import process_manager

apps = process_manager.running()

print()

print("Running Applications")

print("-" * 40)

for app in apps[:30]:

    print(

        app["pid"],

        app["name"]

    )