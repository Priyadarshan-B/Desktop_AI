from difflib import SequenceMatcher


class FuzzyMatcher:

    def similarity(
        self,
        first: str,
        second: str,
    ) -> float:

        return SequenceMatcher(
            None,
            first.lower(),
            second.lower(),
        ).ratio()

    def best_match(
        self,
        target: str,
        candidates: list[str],
        threshold: float = 0.75,
    ):

        best_name = None
        best_score = 0.0

        for candidate in candidates:

            score = self.similarity(
                target,
                candidate,
            )

            if score > best_score:

                best_score = score
                best_name = candidate

        if best_score >= threshold:

            return best_name

        return None


fuzzy_matcher = FuzzyMatcher()