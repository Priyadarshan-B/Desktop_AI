class PlanValidator:

    REQUIRED = (

        "service",

        "operation",

    )

    def validate(
        self,
        task,
    ):

        if not isinstance(task, dict):

            return False

        for field in self.REQUIRED:

            if not task.get(field):

                return False

        return True


plan_validator = PlanValidator()