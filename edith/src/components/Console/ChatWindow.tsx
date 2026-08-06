import { AnimatePresence, motion } from "framer-motion";
import { useChatStore } from "../../stores/chatStore";

export default function ChatWindow() {
  const { messages, loading } = useChatStore();

  return (
    <div className="fixed bottom-32 left-1/2 z-40 h-[420px] w-[900px] -translate-x-1/2 overflow-y-auto px-2">
      <div className="flex flex-col gap-4">
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className={`flex ${
                message.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[75%] rounded-3xl px-5 py-4 backdrop-blur-xl ${
                  message.role === "user"
                    ? "bg-blue-500 text-white"
                    : "border border-cyan-400/20 bg-white/5 text-slate-200"
                }`}
              >
                {message.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="rounded-3xl border border-cyan-400/20 bg-white/5 px-5 py-4 text-slate-300">
              EDITH is thinking...
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
