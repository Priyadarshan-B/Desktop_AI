import SystemStats from "./SystemStats";

export default function StatusBar() {
  return (
    <div className="flex items-center justify-between">

      <div>

        <h1 className="text-4xl font-black tracking-[0.35em] text-white">

          EDITH

        </h1>

        <p className="mt-2 text-slate-400">

          AI Desktop Operating System

        </p>

      </div>

      <SystemStats />

    </div>
  );
}