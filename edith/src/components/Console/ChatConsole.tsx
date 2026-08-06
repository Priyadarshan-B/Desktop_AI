import { useState } from "react";
import { motion } from "framer-motion";
import { SendHorizontal, Mic, Loader2 } from "lucide-react";

import useChat from "../../hooks/useChat";
import { useChatStore } from "../../stores/chatStore";

export default function ChatConsole() {
  const [message, setMessage] = useState("");

  const { send } = useChat();

  const loading = useChatStore((state) => state.loading);

  const handleSend = async () => {
    const text = message.trim();

    if (!text || loading) return;

    setMessage("");

    try {
      await send(text);
    } catch (error) {
      console.error(error);
    }
  };

  const handleKeyDown = async (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key !== "Enter") return;

    e.preventDefault();

    await handleSend();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="w-full"
    >
      <div className="rounded-3xl border border-cyan-500/20 bg-[#0B1220]/90 backdrop-blur-2xl shadow-[0_0_35px_rgba(0,170,255,.08)]">
        <div className="flex items-center gap-4 px-6 py-5">

          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message EDITH..."
            disabled={loading}
            className="flex-1 bg-transparent text-lg text-white outline-none placeholder:text-slate-500"
          />

          <button
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 transition hover:bg-white/10"
          >
            <Mic size={20} className="text-cyan-300" />
          </button>

          <button
            onClick={handleSend}
            disabled={!message.trim() || loading}
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loading ? (
              <Loader2
                size={18}
                className="animate-spin text-white"
              />
            ) : (
              <SendHorizontal
                size={18}
                className="text-white"
              />
            )}
          </button>

        </div>
      </div>
    </motion.div>
  );
}