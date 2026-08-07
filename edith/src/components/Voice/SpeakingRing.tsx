import { ReactNode } from "react";

import "./SpeakingRing.css";

interface SpeakingRingProps {
  size?: number;
  energy?: number;
  active?: boolean;
  children?: ReactNode;
}

export default function SpeakingRing({
  size = 180,
  energy = 0,
  active = false,
  children,
}: SpeakingRingProps) {
  const glow = 20 + energy * 40;

  const scale = 1 + energy * 0.08;

  return (
    <div
      className={`speaking-ring ${active ? "active" : ""}`}
      style={{
        width: size,
        height: size,
        transform: `scale(${scale})`,
      }}
    >
      <div
        className="speaking-ring-glow"
        style={{
          filter: `blur(${glow}px)`,
          opacity: 0.35 + energy * 0.45,
        }}
      />

      <span className="orbit orbit-1" />

      <span className="orbit orbit-2" />

      <span className="orbit orbit-3" />

      <div className="speaking-ring-content">
        {children}
      </div>
    </div>
  );
}