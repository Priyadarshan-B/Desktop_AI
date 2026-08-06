import React from "react";
import "./ListeningRing.css";

export default function ListeningRing({
  size = 180,
  intensity = 0,
  active = false,
  children,
}) {
  const scale = 1 + intensity * 0.18;

  return (
    <div
      className={`listening-ring ${active ? "active" : ""}`}
      style={{
        width: size,
        height: size,
        transform: `scale(${scale})`,
      }}
    >
      <span className="ring ring-1" />
      <span className="ring ring-2" />
      <span className="ring ring-3" />

      <div className="ring-content">{children}</div>
    </div>
  );
}
