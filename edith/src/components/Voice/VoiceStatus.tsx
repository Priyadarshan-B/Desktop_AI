import useVoiceStore, {
  type VoiceStatus as VoiceStatusType,
} from "../../stores/voiceStore";

interface StatusInfo {
  title: string;
  color: string;
}

const STATUS: Record<VoiceStatusType, StatusInfo> = {
  idle: {
    title: "READY",
    color: "text-cyan-400",
  },

  listening: {
    title: "LISTENING",
    color: "text-emerald-400",
  },

  thinking: {
    title: "THINKING",
    color: "text-yellow-400",
  },

  executing: {
    title: "EXECUTING",
    color: "text-orange-400",
  },

  speaking: {
    title: "SPEAKING",
    color: "text-sky-400",
  },
};

export default function VoiceStatus() {
  const status = useVoiceStore((state) => state.status);

  const transcript = useVoiceStore(
    (state) => state.transcript,
  );

  const response = useVoiceStore(
    (state) => state.response,
  );

  const current = STATUS[status];

  return (
    <div className="w-[520px] rounded-2xl border border-cyan-500/20 bg-black/30 shadow-2xl backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-cyan-500/10 px-5 py-3">
        <div>
          <p className="text-xs tracking-[0.3em] text-cyan-300">
            EDITH AI
          </p>

          <h2
            className={`mt-1 text-sm font-semibold ${current.color}`}
          >
            {current.title}
          </h2>
        </div>

        <div
          className={`h-3 w-3 rounded-full ${
            status === "idle"
              ? "bg-cyan-400"
              : status === "listening"
                ? "animate-pulse bg-emerald-400"
                : status === "thinking"
                  ? "animate-pulse bg-yellow-400"
                  : status === "executing"
                    ? "animate-pulse bg-orange-400"
                    : "animate-pulse bg-sky-400"
          }`}
        />
      </div>

      <div className="space-y-4 p-5">
        <div>
          <p className="mb-2 text-[11px] uppercase tracking-[0.25em] text-gray-500">
            You
          </p>

          <div className="min-h-[54px] rounded-xl bg-white/5 p-3 text-sm text-gray-200">
            {transcript || "Waiting for voice input..."}
          </div>
        </div>

        <div>
          <p className="mb-2 text-[11px] uppercase tracking-[0.25em] text-cyan-400">
            EDITH
          </p>

          <div className="min-h-[72px] rounded-xl bg-cyan-500/10 p-3 text-sm leading-6 text-white">
            {response || "Awaiting command..."}
          </div>
        </div>
      </div>
    </div>
  );
}