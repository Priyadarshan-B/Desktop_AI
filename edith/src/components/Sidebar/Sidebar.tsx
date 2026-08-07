import {
  BrainCircuit,
  MessageSquare,
  FolderOpen,
  TerminalSquare,
  Globe,
  Camera,
  Bot,
  Settings,
  HardDrive,
} from "lucide-react";

const menus = [
  {
    title: "Chat",
    icon: MessageSquare,
  },
  {
    title: "Memory",
    icon: BrainCircuit,
  },
  {
    title: "Files",
    icon: FolderOpen,
  },
  {
    title: "Vision",
    icon: Camera,
  },
  {
    title: "Browser",
    icon: Globe,
  },
  {
    title: "Terminal",
    icon: TerminalSquare,
  },
  {
    title: "Automation",
    icon: Bot,
  },
  {
    title: "Settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  return (
    <aside className="flex w-72 shrink-0 flex-col border-r border-white/10 bg-[#050A12]/95 backdrop-blur-xl">
      {/* Logo */}

      <div className="border-b border-white/10 p-8">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10">
            <BrainCircuit size={34} className="text-cyan-400" />
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-widest text-white">
              EDITH
            </h1>

            <p className="mt-1 text-xs uppercase tracking-[0.25em] text-cyan-400">
              AI OS
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}

      <div className="scrollbar-none flex-1 overflow-y-auto p-5">
        {menus.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.title}
              className="
              mb-2
              flex
              w-full
              items-center
              gap-4
              rounded-2xl
              px-4
              py-4
              transition
              hover:bg-cyan-500/10
              hover:text-cyan-400
              "
            >
              <Icon size={22} />

              <span className="text-base">{item.title}</span>
            </button>
          );
        })}
      </div>

      {/* Footer */}

      <div className="border-t border-white/10 p-5">
        <div className="rounded-2xl bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <HardDrive className="text-cyan-400" size={22} />

            <div>
              <p className="text-xs uppercase tracking-wider text-slate-500">
                Workspace
              </p>

              <p className="text-white">Local Desktop</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
