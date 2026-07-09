from abc import ABC, abstractmethod


class Service(ABC):

    @abstractmethod
    def execute(
        self,
        operation: str,
        **kwargs,
    ):
        """
        Execute a service operation.

        Parameters
        ----------
        operation : str
            Operation name (open, close, search, etc.)

        kwargs :
            Operation parameters.
        """
        raise NotImplementedError