import { useEffect } from "react";

import voiceManager from "../../services/voiceManager";

import VoiceOrb from "./VoiceOrb";
import VoiceStatus from "./VoiceStatus";
import WaveVisualizer from "./WaveVisualizer";

import useVoiceStore from "../../stores/voiceStore";
import useChat from "../../hooks/useChat";

export default function VoiceProvider() {
  const status = useVoiceStore((state) => state.status);

  const { send } = useChat();

  useEffect(() => {
    console.log("Voice Manager Initialized");

    // Connect Voice → Normal Chat
    voiceManager.setChatSender(send);

    // Initialize Voice Manager
    voiceManager.initialize();

    return () => {
      voiceManager.shutdown();
    };
  }, [send]);

  return (
    <div
      className="
      fixed
      bottom-6
      right-6
      z-50
      pointer-events-none
      "
    >
      <div className="flex flex-col items-end gap-3">
        <VoiceOrb size={130} />

        {(status === "listening" ||
          status === "thinking" ||
          status === "speaking") && (
          <>
            <WaveVisualizer width={180} height={45} />

            <VoiceStatus />
          </>
        )}
      </div>
    </div>
  );
}
