import { useEffect } from "react";

import voiceRecorder from "../services/voiceRecorder";

export default function usePushToTalk(key = "Space") {
  useEffect(() => {
    const onKeyDown = async (event) => {
      if (event.repeat) return;

      if (event.code !== key) return;

      event.preventDefault();

      if (!voiceRecorder.isRecording()) {
        await voiceRecorder.start();
      }
    };

    const onKeyUp = (event) => {
      if (event.code !== key) return;

      event.preventDefault();

      if (voiceRecorder.isRecording()) {
        voiceRecorder.stop();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [key]);
}
