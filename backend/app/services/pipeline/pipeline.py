from app.services.pipeline.stage_registry import stage_registry

from app.services.pipeline.stages.normalize_stage import normalize_stage
from app.services.pipeline.stages.alias_stage import alias_stage
from app.services.pipeline.stages.entity_stage import entity_stage
from app.services.pipeline.stages.validation_stage import validation_stage


class CommandPipeline:

    def process(self, command):

        for stage in stage_registry.get_stages():

            command = stage.process(command)

        return command


command_pipeline = CommandPipeline()