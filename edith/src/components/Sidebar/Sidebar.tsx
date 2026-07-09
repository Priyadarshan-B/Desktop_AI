import {
  Home,
  Brain,
  FolderOpen,
  Terminal,
  Camera,
  Settings,
  Cpu,
} from "lucide-react";

const menus = [
  { icon: Home, title: "Home" },
  { icon: Brain, title: "Memory" },
  { icon: FolderOpen, title: "Files" },
  { icon: Terminal, title: "Terminal" },
  { icon: Camera, title: "Vision" },
  { icon: Cpu, title: "Automation" },
  { icon: Settings, title: "Settings" },
];

export default function Sidebar() {
  return (
    <aside className="w-24 border-r border-white/10 bg-white/5 backdrop-blur-xl flex flex-col items-center py-6 gap-5">

      <div className="mb-6">

        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-500/20 shadow-[0_0_40px_rgba(59,130,246,.6)]">

          <Brain size={30} className="text-blue-400" />

        </div>

      </div>

      {menus.map((item) => {

        const Icon = item.icon;

        return (
          <button
            key={item.title}
            className="group flex w-16 flex-col items-center gap-2 rounded-2xl p-3 transition hover:bg-blue-500/10"
          >
            <Icon
              size={24}
              className="text-slate-300 group-hover:text-blue-400"
            />

            <span className="text-[11px] text-slate-400">
              {item.title}
            </span>
          </button>
        );
      })}
    </aside>
  );
}