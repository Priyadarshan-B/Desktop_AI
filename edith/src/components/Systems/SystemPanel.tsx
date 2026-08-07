import {
  Cpu,
  MemoryStick,
  HardDrive,
  BatteryCharging,
  MonitorSmartphone,
  Bot,
  BrainCircuit,
  Mic,
  Eye,
  Globe,
} from "lucide-react";

import useSystem from "../../hooks/useSystem";

function Progress({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm text-slate-400">{label}</span>

        <span className="text-sm font-semibold text-white">{value}%</span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-white/5">
        <div
          className={`h-full rounded-full ${color}`}
          style={{
            width: `${Math.min(value, 100)}%`,
          }}
        />
      </div>
    </div>
  );
}

function Module({
  icon: Icon,
  title,
  status,
}: {
  icon: any;
  title: string;
  status: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 px-4 py-3">
      <div className="flex items-center gap-3">
        <Icon size={18} className="text-cyan-400" />

        <span className="text-sm text-white">{title}</span>
      </div>

      <span
        className={`rounded-full px-2 py-1 text-xs ${
          status === "Ready" || status === "Connected"
            ? "bg-emerald-500/20 text-emerald-400"
            : "bg-yellow-500/20 text-yellow-300"
        }`}
      >
        {status}
      </span>
    </div>
  );
}

export default function SystemPanel() {
  const system = useSystem();

  if (!system) {
    return (
      <div className="flex h-full items-center justify-center rounded-3xl border border-white/10 bg-[#0B1018]/80">
        <span className="text-slate-400">Loading...</span>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0B1018]/80 backdrop-blur-xl">
      {/* Header */}

      <div className="border-b border-white/10 p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">EDITH</h2>

            <p className="mt-1 text-xs text-slate-500">LIVE SYSTEM</p>
          </div>

          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" />

            <span className="text-xs text-emerald-400">ONLINE</span>
          </div>
        </div>
      </div>

      {/* Content */}

      <div className="scrollbar-none flex-1 space-y-6 overflow-y-auto p-5">
        {/* Modules */}

        <div>
          <p className="mb-3 text-xs uppercase tracking-widest text-slate-500">
            Modules
          </p>

          <div className="space-y-2">
            <Module icon={Bot} title="Gemini" status="Connected" />

            <Module icon={BrainCircuit} title="Planner" status="Ready" />

            <Module icon={Mic} title="Voice" status="Idle" />

            <Module icon={Eye} title="Vision" status="Idle" />

            <Module icon={Globe} title="Browser" status="Ready" />
          </div>
        </div>

        {/* Resources */}

        <div>
          <p className="mb-3 text-xs uppercase tracking-widest text-slate-500">
            Resources
          </p>

          <div className="space-y-5">
            <Progress
              label="CPU"
              value={system.cpu.usage}
              color="bg-cyan-500"
            />

            <Progress
              label="RAM"
              value={system.ram.percent}
              color="bg-violet-500"
            />

            <Progress
              label="Disk"
              value={system.disk.percent}
              color="bg-orange-500"
            />
          </div>
        </div>

        {/* Hardware */}

        <div>
          <p className="mb-3 text-xs uppercase tracking-widest text-slate-500">
            Hardware
          </p>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white/5 p-4">
              <Cpu className="mb-3 text-cyan-400" size={20} />

              <p className="text-xs text-slate-500">CPU</p>

              <p className="mt-1 font-semibold text-white">
                {system.cpu.frequency} MHz
              </p>
            </div>

            <div className="rounded-xl bg-white/5 p-4">
              <MemoryStick className="mb-3 text-cyan-400" size={20} />

              <p className="text-xs text-slate-500">RAM</p>

              <p className="mt-1 font-semibold text-white">
                {system.ram.used} / {system.ram.total} GB
              </p>
            </div>

            <div className="rounded-xl bg-white/5 p-4">
              <HardDrive className="mb-3 text-cyan-400" size={20} />

              <p className="text-xs text-slate-500">Storage</p>

              <p className="mt-1 font-semibold text-white">
                {system.disk.used} GB
              </p>
            </div>

            <div className="rounded-xl bg-white/5 p-4">
              <BatteryCharging className="mb-3 text-cyan-400" size={20} />

              <p className="text-xs text-slate-500">Battery</p>

              <p className="mt-1 font-semibold text-white">
                {system.battery ? `${system.battery.percent}%` : "Desktop"}
              </p>
            </div>
          </div>
        </div>

        {/* Platform */}

        <div className="rounded-2xl bg-white/5 p-4">
          <div className="flex items-center gap-3">
            <MonitorSmartphone size={20} className="text-cyan-400" />

            <div>
              <p className="text-xs text-slate-500">Platform</p>

              <p className="text-white">{system.system.platform}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
