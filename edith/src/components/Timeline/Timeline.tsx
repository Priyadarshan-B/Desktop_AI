import { CheckCircle2 } from "lucide-react";

export default function Timeline() {
  return (
    <div className="w-[420px] rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">

      <h2 className="mb-5 text-lg font-semibold text-white">

        Recent Activity

      </h2>

      {[
        "Opened VS Code",
        "Opened GitHub",
        "Screenshot Captured",
        "OCR Completed",
      ].map((item) => (
        <div
          key={item}
          className="mb-4 flex items-center gap-3"
        >
          <CheckCircle2 className="text-green-400" />

          <span className="text-slate-300">

            {item}

          </span>
        </div>
      ))}

    </div>
  );
}