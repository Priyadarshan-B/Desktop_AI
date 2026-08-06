import { useEffect } from "react";

import useVoiceStore from "../../stores/voiceStore";
import voiceManager from "../../services/voiceManager";

import ListeningRing from "./ListeningRing";
import SpeakingRing from "./SpeakingRing";

export default function VoiceOrb({ size = 180 }) {
  const status = useVoiceStore((state) => state.status);
  const peak = useVoiceStore((state) => state.peak);
  const average = useVoiceStore((state) => state.average);

  const energy = Math.max(peak, average, 0.08);

  useEffect(() => {
    const onKeyDown = async (event) => {
      if (event.repeat) return;

      if (event.code !== "Space") return;

      event.preventDefault();

      if (status === "idle") {
        await voiceManager.startListening();
      }
    };

    const onKeyUp = (event) => {
      if (event.code !== "Space") return;

      event.preventDefault();

      if (status === "listening") {
        voiceManager.stopListening();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [status]);

  const orb = (
    <div
      className={`voice-orb-core ${status}`}
      style={{
        width: size * 0.48,
        height: size * 0.48,
        transform: `scale(${1 + energy * 0.12})`,
      }}
    >
      <div
        className="voice-orb-inner"
        style={{
          boxShadow: `
            0 0 ${40 + energy * 60}px rgba(0,255,255,.45),
            0 0 ${80 + energy * 80}px rgba(0,180,255,.25)
          `,
        }}
      />
    </div>
  );

  if (status === "listening") {
    return (
      <ListeningRing active size={size} intensity={energy}>
        {orb}
      </ListeningRing>
    );
  }

  if (status === "speaking") {
    return (
      <SpeakingRing active size={size} energy={energy}>
        {orb}
      </SpeakingRing>
    );
  }

  return (
    <div
      className={`voice-orb-${status}`}
      style={{
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {orb}
    </div>
  );
}
