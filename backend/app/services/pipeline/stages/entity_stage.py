from app.services.pipeline.stage import PipelineStage
from app.services.pipeline.stage_registry import stage_registry


class EntityStage(PipelineStage):

    def process(
        self,
        command,
    ):

        if command.intent:

            print("\n========== Entity Stage ==========")
            print(f"Intent : {command.intent}")
            print(f"Target : {command.target}")

        return command


entity_stage = EntityStage()

stage_registry.register(entity_stage)