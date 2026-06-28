from app.services.entity.entity_resolver import entity_resolver


class EntityDetector:

    def detect(
        self,
        text: str,
    ):

        entity = entity_resolver.resolve(text)

        if entity:

            return entity

        return None


entity_detector = EntityDetector()