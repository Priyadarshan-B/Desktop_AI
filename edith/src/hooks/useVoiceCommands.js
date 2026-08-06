import { useEffect } from "react";

import voiceCommands from "../services/voiceCommands";
import useVoiceStore from "../stores/voiceStore";

export default function useVoiceCommands() {
  const transcript = useVoiceStore((state) => state.transcript);

  useEffect(() => {
    if (!transcript) return;

    const command = transcript.trim().toLowerCase();

    switch (command) {
      case "stop":
      case "edith stop":
        voiceCommands.execute("stop");
        break;

      case "reset":
      case "edith reset":
        voiceCommands.execute("reset");
        break;

      case "mute":
      case "edith mute":
        voiceCommands.execute("mute");
        break;

      case "unmute":
      case "edith unmute":
        voiceCommands.execute("unmute");
        break;

      default:
        break;
    }
  }, [transcript]);
}
