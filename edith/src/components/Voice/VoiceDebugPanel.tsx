import useVoiceStore from "../../stores/voiceStore";

export default function VoiceDebugPanel() {
  const { status, average, peak, bars, isConnected, isMuted } = useVoiceStore();

  return (
    <div className="fixed bottom-6 right-6 z-50 w-80 rounded-xl border border-cyan-500/20 bg-black/70 p-4 font-mono text-xs text-white backdrop-blur-xl">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-semibold text-cyan-300">Voice Debug</span>

        <span
          className={`h-2.5 w-2.5 rounded-full ${
            isConnected ? "bg-green-400" : "bg-red-500"
          }`}
        />
      </div>

      <div className="space-y-2">
        <div className="flex justify-between">
          <span>Status</span>
          <span className="text-cyan-300">{status}</span>
        </div>

        <div className="flex justify-between">
          <span>Muted</span>
          <span>{isMuted ? "Yes" : "No"}</span>
        </div>

        <div className="flex justify-between">
          <span>Average</span>
          <span>{average.toFixed(3)}</span>
        </div>

        <div className="flex justify-between">
          <span>Peak</span>
          <span>{peak.toFixed(3)}</span>
        </div>

        <div className="mt-4">
          <div className="mb-2 text-[11px] text-gray-400">Live Audio</div>

          <div className="flex h-12 items-end gap-[2px]">
            {bars.slice(0, 32).map((bar, index) => (
              <div
                key={index}
                className="flex-1 rounded-full bg-cyan-400 transition-all duration-75"
                style={{
                  height: `${Math.max(bar * 100, 3)}%`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
