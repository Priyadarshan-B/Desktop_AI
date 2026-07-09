class GoalManager:

    def __init__(self):

        self.current_goal = None

    def set(self, goal):

        self.current_goal = goal

    def get(self):

        return self.current_goal

    def clear(self):

        self.current_goal = None


goal_manager = GoalManager()