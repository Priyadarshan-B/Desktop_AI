import {
  Bot,
  BrainCircuit,
  Cpu,
  Database,
  HardDrive,
  Activity,
} from "lucide-react";

export default function Dashboard() {
  const cards = [
    {
      icon: Bot,
      title: "Assistant",
      value: "EDITH Online",
    },
    {
      icon: BrainCircuit,
      title: "AI Model",
      value: "Gemini",
    },
    {
      icon: Database,
      title: "Memory",
      value: "Connected",
    },
    {
      icon: HardDrive,
      title: "Indexed Files",
      value: "Ready",
    },
    {
      icon: Cpu,
      title: "Automation",
      value: "Idle",
    },
    {
      icon: Activity,
      title: "System",
      value: "Healthy",
    },
  ];

  return (
    <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-[#0A0F1C]/70 p-8 backdrop-blur-xl">

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white">
          EDITH
        </h1>

        <p className="mt-2 text-slate-400">
          Your Personal Desktop AI Assistant
        </p>
      </div>

      <div className="grid flex-1 grid-cols-2 gap-5">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-cyan-400/30 hover:bg-white/10"
            >
              <Icon
                size={30}
                className="mb-5 text-cyan-400"
              />

              <p className="text-sm text-slate-400">
                {card.title}
              </p>

              <h2 className="mt-2 text-xl font-semibold text-white">
                {card.value}
              </h2>
            </div>
          );
        })}
      </div>
    </div>
  );
}