import {
  Cpu,
  Wifi,
  Brain,
  Activity,
} from "lucide-react";

export default function SystemStats() {
  return (
    <div className="flex gap-4">

      {[
        { icon: Cpu, value: "CPU" },
        { icon: Activity, value: "RAM" },
        { icon: Wifi, value: "NET" },
        { icon: Brain, value: "AI" },
      ].map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.value}
            className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-xl"
          >
            <Icon size={16} />

            <span className="text-sm">

              {item.value}

            </span>

          </div>
        );
      })}

    </div>
  );
}