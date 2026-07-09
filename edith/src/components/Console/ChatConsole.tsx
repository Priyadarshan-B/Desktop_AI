import { motion } from "framer-motion";
import { SendHorizontal } from "lucide-react";

export default function ChatConsole() {
  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: .5 }}
      className="fixed bottom-6 left-1/2 z-50 w-[900px] -translate-x-1/2 rounded-3xl border border-blue-400/20 bg-black/40 backdrop-blur-3xl"
    >
      <div className="flex items-center gap-4 p-5">

        <input
          placeholder="Talk to EDITH..."
          className="flex-1 bg-transparent text-lg text-white outline-none placeholder:text-slate-500"
        />

        <button className="rounded-2xl bg-blue-500 p-3 transition hover:bg-blue-400">

          <SendHorizontal className="text-white" />

        </button>

      </div>
    </motion.div>
  );
}