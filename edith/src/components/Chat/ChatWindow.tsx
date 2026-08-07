import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, User } from "lucide-react";

import { useChatStore } from "../../stores/chatStore";
import MarkdownRenderer from "../Markdown/MarkdownRenderer";

export default function ChatWindow() {
  const messages = useChatStore((state) => state.messages);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="max-w-2xl text-center">
          <h1 className="text-5xl font-bold text-white">
            Welcome to EDITH
          </h1>

          <p className="mt-5 text-lg leading-8 text-slate-400">
            Your intelligent desktop assistant. Ask anything, automate
            tasks, browse the web, write code, analyze files and control
            your computer.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex h-full w-full max-w-5xl flex-col overflow-y-auto px-6 py-8 scrollbar-none">
      <AnimatePresence initial={false}>
        {messages.map((message, index) => {
          const isUser = message.role === "user";

          return (
            <motion.div
              key={index}
              layout
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.2,
              }}
              className={`mb-6 flex ${
                isUser ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`flex max-w-[85%] gap-4 ${
                  isUser ? "flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                    isUser
                      ? "bg-cyan-500"
                      : "border border-cyan-500/30 bg-cyan-500/10"
                  }`}
                >
                  {isUser ? (
                    <User size={18} />
                  ) : (
                    <Bot
                      size={18}
                      className="text-cyan-400"
                    />
                  )}
                </div>

                <div
                  className={`rounded-3xl px-6 py-4 ${
                    isUser
                      ? "bg-cyan-500 text-white"
                      : "border border-white/10 bg-white/5 text-slate-200 backdrop-blur-xl"
                  }`}
                >
                  <MarkdownRenderer
                    content={message.content}
                  />
                </div>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>

      <div ref={bottomRef} />
    </div>
  );
}