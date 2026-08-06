import { useEffect } from "react";

import VoiceOrb from "./VoiceOrb";
import VoiceStatus from "./VoiceStatus";
import WaveVisualizer from "./WaveVisualizer";

import useVoice from "../../hooks/useVoice";
import voiceManager from "../../services/voiceManager";
import useVoiceStore from "../../stores/voiceStore";

export default function VoiceProvider() {
  useVoice();

  const status = useVoiceStore((state) => state.status);

  useEffect(() => {
    voiceManager.initialize();

    return () => {
      voiceManager.shutdown();
    };
  }, []);

  return (
    <>
      {/* Center Orb */}
      <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-5">
          <VoiceOrb size={180} />

          {(status === "listening" ||
            status === "thinking" ||
            status === "speaking") && (
            <WaveVisualizer width={240} height={72} />
          )}
        </div>
      </div>

      {/* Bottom Status */}
      <div className="pointer-events-none fixed bottom-8 left-1/2 z-50 -translate-x-1/2">
        <VoiceStatus />
      </div>
    </>
  );
}
