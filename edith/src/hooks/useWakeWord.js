import { useEffect } from "react";

import voiceCommands from "../services/voiceCommands";

const DEFAULT_WAKE_WORDS = ["edith", "hey edith", "ok edith"];

export default function useWakeWord(
  transcript,
  wakeWords = DEFAULT_WAKE_WORDS,
) {
  useEffect(() => {
    if (!transcript) return;

    const text = transcript.trim().toLowerCase();

    const matched = wakeWords.some((word) =>
      text.startsWith(word.toLowerCase()),
    );

    if (!matched) return;

    voiceCommands.execute("listening");
  }, [transcript, wakeWords]);
}
