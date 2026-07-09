WAKE_WORD = "edith"


def detected(text):

    return WAKE_WORD in text.lower()