import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, User } from "lucide-react";

import { useChatStore } from "../../stores/chatStore";
import MarkdownRenderer from "../Markdown/MarkdownRenderer";

export default function ChatWindow() {
  const messages = useChatStore((state) => state.messages);
  const loading = useChatStore((state) => state.loading);

  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll while streaming

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);
  // console.log(messages);
  return (
    <div
      className="
      scrollbar-none
      flex-1
      overflow-y-auto
      px-8
      py-6
      "
    >
      {messages.length === 0 && (
        <div className="flex h-full flex-col items-center justify-center">
          <Bot size={70} className="text-cyan-400 opacity-70" />

          <h1 className="mt-8 text-4xl font-semibold text-white">
            Welcome to EDITH
          </h1>

          <p className="mt-3 max-w-xl text-center text-slate-400">
            Your intelligent desktop assistant. Ask anything, control your
            computer, automate workflows, browse the web, analyze files, write
            code and more.
          </p>
        </div>
      )}

      <div className="mx-auto flex max-w-5xl flex-col gap-7">
        <AnimatePresence>
          {messages.map((message, index) => {
            const user = message.role === "user";

            return (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.25,
                }}
                className={`flex ${user ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`
                  flex
                  max-w-[80%]
                  gap-4
                  ${user ? "flex-row-reverse" : ""}
                  `}
                >
                  {/* Avatar */}

                  <div
                    className={`
                    mt-1
                    flex
                    h-10
                    w-10
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    ${user ? "bg-cyan-500" : "bg-white/10"}
                    `}
                  >
                    {user ? (
                      <User size={18} className="text-white" />
                    ) : (
                      <Bot size={18} className="text-cyan-400" />
                    )}
                  </div>

                  {/* Bubble */}

                  <div
                    className={`
                    rounded-3xl
                    px-6
                    py-4
                    leading-8
                    backdrop-blur-xl
                    ${
                      user
                        ? "bg-cyan-500 text-white"
                        : "border border-white/10 bg-white/5 text-slate-200"
                    }
                    `}
                  >
                    <div className="whitespace-pre-wrap break-words text-slate-200">
                      {message.content}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {loading && (
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            className="flex items-center gap-3 pl-14"
          >
            <div className="flex gap-1">
              <span className="h-2 w-2 animate-bounce rounded-full bg-cyan-400" />

              <span
                className="h-2 w-2 animate-bounce rounded-full bg-cyan-400"
                style={{
                  animationDelay: "0.15s",
                }}
              />

              <span
                className="h-2 w-2 animate-bounce rounded-full bg-cyan-400"
                style={{
                  animationDelay: "0.3s",
                }}
              />
            </div>

            <span className="text-sm text-slate-400">EDITH is thinking...</span>
          </motion.div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}
