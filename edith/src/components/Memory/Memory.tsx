import { Cpu, MemoryStick, Wifi, Clock3, Circle } from "lucide-react";

export default function Header() {
  const time = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <header className="flex h-16 items-center justify-between rounded-2xl border border-cyan-500/10 bg-[#0B1018]/80 px-6 backdrop-blur-xl">
      <div>
        <h1 className="text-2xl font-bold tracking-widest text-cyan-300">
          EDITH
        </h1>

        <p className="text-xs text-slate-500">Even Dead I'm The Hero</p>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 text-emerald-400">
          <Circle size={10} fill="currentColor" />
          ONLINE
        </div>

        <div className="flex items-center gap-2 text-slate-300">
          <Cpu size={16} />
          CPU --
        </div>

        <div className="flex items-center gap-2 text-slate-300">
          <MemoryStick size={16} />
          RAM --
        </div>

        <div className="flex items-center gap-2 text-slate-300">
          <Wifi size={16} />
          Connected
        </div>

        <div className="flex items-center gap-2 text-cyan-300">
          <Clock3 size={16} />
          {time}
        </div>
      </div>
    </header>
  );
}
