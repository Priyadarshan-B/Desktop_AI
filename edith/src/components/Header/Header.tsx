import { Cpu, Settings } from "lucide-react";

export default function Header() {
    return (
        <header className="h-16 border-b border-zinc-800 bg-zinc-950 flex items-center justify-between px-6">

            <div>

                <h1 className="text-2xl font-bold tracking-wide text-blue-400">
                    EDITH
                </h1>

                <p className="text-xs text-zinc-500">
                    Enhanced Desktop Intelligence & Tactical Helper
                </p>

            </div>

            <div className="flex items-center gap-5">

                <div className="flex items-center gap-2">

                    <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>

                    <span className="text-sm text-zinc-400">
                        Online
                    </span>

                </div>

                <button className="text-zinc-400 hover:text-white transition">

                    <Cpu size={20} />

                </button>

                <button className="text-zinc-400 hover:text-white transition">

                    <Settings size={20} />

                </button>

            </div>

        </header>
    );
}