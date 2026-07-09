import { motion } from "framer-motion";
import { Cpu, Brain, Eye, Mic } from "lucide-react";

const modules = [
  { icon: Cpu, label: "Loading Core Engine" },
  { icon: Brain, label: "Loading Memory" },
  { icon: Eye, label: "Loading Vision" },
  { icon: Mic, label: "Loading Voice" },
];

export default function BootScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-[#040507]"
    >
      <motion.h1
        initial={{ scale: .7 }}
        animate={{ scale: 1 }}
        transition={{ duration: .6 }}
        className="mb-12 text-7xl font-black tracking-[0.6em] text-blue-400"
      >
        EDITH
      </motion.h1>

      <div className="w-[520px] space-y-6">

        {modules.map((m, i) => {
          const Icon = m.icon;

          return (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: i * .35,
                duration: .4,
              }}
              className="rounded-2xl border border-blue-500/20 bg-white/5 p-5 backdrop-blur-xl"
            >
              <div className="mb-3 flex items-center gap-4">

                <Icon className="text-blue-400" />

                <span>{m.label}</span>

              </div>

              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{
                  delay: i * .35,
                  duration: .7,
                }}
                className="h-1 rounded-full bg-blue-500"
              />

            </motion.div>
          );
        })}

      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="mt-14 text-slate-400"
      >
        Initializing AI Operating System...
      </motion.p>

    </motion.div>
  );
}