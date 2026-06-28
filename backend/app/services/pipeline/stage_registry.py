class StageRegistry:

    def __init__(self):

        self.stages = []

    def register(self, stage):

        self.stages.append(stage)

    def get_stages(self):

        return self.stages


stage_registry = StageRegistry()