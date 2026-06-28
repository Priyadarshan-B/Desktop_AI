from app.services.pipeline.stage import PipelineStage
from app.services.pipeline.stage_registry import stage_registry


class NormalizeStage(PipelineStage):

    def process(self, command):

        command.normalized = (

            command.normalized

            .strip()

            .lower()

        )

        return command


normalize_stage = NormalizeStage()

stage_registry.register(
    normalize_stage
)