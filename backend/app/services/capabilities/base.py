from abc import ABC, abstractmethod


class Capability(ABC):

    @abstractmethod
    def execute(
        self,
        operation: str,
        **kwargs,
    ):
        pass