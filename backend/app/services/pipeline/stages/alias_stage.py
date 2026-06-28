from app.services.pipeline.stage import PipelineStage
from app.services.pipeline.stage_registry import stage_registry


class AliasStage(PipelineStage):

    def process(self, command):

        return command


alias_stage = AliasStage()

stage_registry.register(
    alias_stage
)