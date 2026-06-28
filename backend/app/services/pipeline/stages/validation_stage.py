from app.services.pipeline.stage import PipelineStage
from app.services.pipeline.stage_registry import stage_registry


class ValidationStage(PipelineStage):

    def process(self, command):

        return command


validation_stage = ValidationStage()

stage_registry.register(
    validation_stage
)