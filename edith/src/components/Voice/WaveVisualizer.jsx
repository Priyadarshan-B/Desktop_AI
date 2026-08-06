import useVoiceStore from "../../stores/voiceStore";
import "./WaveVisualizer.css";

export default function WaveVisualizer({ width = 240, height = 72 }) {
  const bars = useVoiceStore((state) => state.bars);
  const status = useVoiceStore((state) => state.status);

  if (status === "idle") return null;

  return (
    <div
      className="wave-visualizer"
      style={{
        width,
        height,
      }}
    >
      {bars.map((value, index) => (
        <div
          key={index}
          className={`wave-bar ${status}`}
          style={{
            height: `${Math.max(4, value * height)}px`,
            opacity: 0.4 + value * 0.6,
            transform: `scaleY(${0.8 + value * 0.4})`,
            transitionDelay: `${index * 4}ms`,
          }}
        />
      ))}
    </div>
  );
}
