import { useEffect, useRef, useState } from "react";
import { Paperclip, Mic, SendHorizontal, Loader2 } from "lucide-react";
import voiceManager from "../../services/voiceManager";
import useVoiceStore from "../../stores/voiceStore";

import useChat from "../../hooks/useChat";
import { useChatStore } from "../../stores/chatStore";

export default function ChatConsole() {
  const [text, setText] = useState("");

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const voiceStatus = useVoiceStore((state) => state.status);

  const { send } = useChat();

  const loading = useChatStore((state) => state.loading);

  function resize() {
    const textarea = textareaRef.current;

    if (!textarea) return;

    textarea.style.height = "0px";

    textarea.style.height = Math.min(textarea.scrollHeight, 180) + "px";
  }

  useEffect(() => {
    resize();
  }, [text]);

  async function handleSend() {
    const message = text.trim();

    if (!message || loading) return;

    setText("");

    if (textareaRef.current) {
      textareaRef.current.style.height = "52px";
    }

    try {
      await send(message);
    } catch (err) {
      console.error(err);
    }
  }

  async function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key !== "Enter") return;

    if (e.shiftKey) return;

    e.preventDefault();

    await handleSend();
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-[#0B1018]/90 shadow-[0_0_30px_rgba(0,255,255,.05)] backdrop-blur-2xl">
      <div className="flex items-end gap-3 p-4">
        {/* Attachment */}

        <button className="rounded-xl p-3 transition hover:bg-white/10">
          <Paperclip size={20} className="text-slate-400" />
        </button>

        {/* Text */}

        <textarea
          ref={textareaRef}
          rows={1}
          value={text}
          disabled={loading}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask EDITH anything..."
          className="
          scrollbar-none
          min-h-[52px]
          max-h-[180px]
          flex-1
          resize-none
          overflow-y-auto
          bg-transparent
          py-3
          text-[15px]
          leading-7
          text-white
          outline-none
          placeholder:text-slate-500
          "
        />

        {/* Voice */}

        <button
          onClick={() => {
            console.log("Mic Clicked");

            voiceManager.toggleListening();
          }}
          className={`
    rounded-xl
    p-3
    transition
    ${voiceStatus === "listening" ? "bg-red-500/30" : "hover:bg-cyan-500/20"}
  `}
        >
          <Mic
            size={20}
            className={
              voiceStatus === "listening" ? "text-red-400" : "text-cyan-400"
            }
          />
        </button>

        {/* Send */}

        <button
          disabled={!text.trim() || loading}
          onClick={handleSend}
          className="
          rounded-xl
          bg-cyan-500
          p-3
          transition
          hover:bg-cyan-400
          disabled:cursor-not-allowed
          disabled:opacity-40
          "
        >
          {loading ? (
            <Loader2 size={20} className="animate-spin text-white" />
          ) : (
            <SendHorizontal size={20} className="text-white" />
          )}
        </button>
      </div>

      <div className="border-t border-white/5 px-5 py-2">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>
            Press <b>Enter</b> to send · <b>Shift + Enter</b> for new line
          </span>

          <span>EDITH AI Assistant</span>
        </div>
      </div>
    </div>
  );
}
