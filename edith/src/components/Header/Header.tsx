import {
  Cpu,
  MemoryStick,
  BatteryCharging,
  Wifi,
  Clock3,
  Bot,
} from "lucide-react";
import { useEffect, useState } from "react";
import useSystem from "../../hooks/useSystem";

export default function Header() {
  const system = useSystem();

  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      );

    update();

    const timer = setInterval(update, 10000000);

    return () => clearInterval(timer);
  }, []);

  return (
    <header className="flex h-20 items-center justify-between rounded-3xl border border-white/10 bg-[#0A1018]/80 px-8 backdrop-blur-2xl">
      <div>
        <h1 className="text-3xl font-bold tracking-wide text-white">EDITH</h1>

        <p className="mt-1 text-sm text-slate-400">Even Dead I'm The Hero</p>
      </div>

      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2">
          <Bot size={18} className="text-cyan-400" />

          <span className="text-cyan-300">Gemini</span>
        </div>

        <div className="flex items-center gap-2">
          <Cpu size={18} className="text-cyan-400" />

          <span>{system ? `${system.cpu.usage}%` : "--"}</span>
        </div>

        <div className="flex items-center gap-2">
          <MemoryStick size={18} className="text-cyan-400" />

          <span>{system ? `${system.ram.percent}%` : "--"}</span>
        </div>

        <div className="flex items-center gap-2">
          <BatteryCharging size={18} className="text-cyan-400" />

          <span>
            {system?.battery ? `${system.battery.percent}%` : "Desktop"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Wifi size={18} className="text-emerald-400" />

          <span className="text-emerald-400">Online</span>
        </div>

        <div className="flex items-center gap-2">
          <Clock3 size={18} className="text-cyan-400" />

          <span>{time}</span>
        </div>
      </div>
    </header>
  );
}
