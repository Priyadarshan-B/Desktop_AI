import { useEffect } from "react";

import voiceLifecycle from "../services/voiceLifecycle";

export default function useVoiceLifecycle() {
  useEffect(() => {
    voiceLifecycle.initialize();

    return () => {
      voiceLifecycle.shutdown();
    };
  }, []);

  return {
    initialize: () => voiceLifecycle.initialize(),
    shutdown: () => voiceLifecycle.shutdown(),
    restart: () => voiceLifecycle.restart(),
    startListening: () => voiceLifecycle.startListening(),
    stopListening: () => voiceLifecycle.stopListening(),
    interrupt: () => voiceLifecycle.interrupt(),
  };
}
