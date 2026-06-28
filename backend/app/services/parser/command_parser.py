from .command import Command

from .text_cleaner import text_cleaner
from .action_detector import action_detector
from .entity_extractor import entity_extractor
from .query_detector import query_detector

from app.services.entity.entity_resolver import entity_resolver


class CommandParser:

    def parse(
        self,
        text: str,
    ):

        # ----------------------------------
        # Original Command
        # ----------------------------------

        command = Command(
            original=text,
        )

        # ----------------------------------
        # Clean sentence
        # ----------------------------------

        cleaned = text_cleaner.clean(text)

        command.normalized = cleaned

        # ----------------------------------
        # Detect Action
        # ----------------------------------

        command.action = action_detector.detect(
            cleaned
        )

        # ----------------------------------
        # Detect Entity Text
        # ----------------------------------

        entity_text = entity_extractor.extract(
            cleaned
        )

        # ----------------------------------
        # Resolve Entity
        # ----------------------------------

        if entity_text:

            entity = entity_resolver.resolve(
                entity_text
            )

            if entity:

                command.intent = entity["intent"]
                command.target = entity["name"]
                command.entity = entity["data"]

            else:

                command.target = entity_text

        # ----------------------------------
        # Detect Query
        # ----------------------------------

        command.query = query_detector.detect(
            cleaned,
            command.action,
        )

        return command


command_parser = CommandParser()