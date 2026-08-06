import { useEffect } from "react";
import {
  MessageSquarePlus,
  Search,
  Trash2,
} from "lucide-react";

import useSessions from "../../hooks/useSessions";
import { useChatStore } from "../../stores/chatStore";

export default function SessionSidebar() {
  const {
    sessions,
    sessionId,
    setSessionId,
    clearMessages,
  } = useChatStore();

  const { refresh, openSession } = useSessions();

  useEffect(() => {
    refresh();
  }, []);

  const handleNewChat = () => {
    setSessionId(null);
    clearMessages();
  };

  return (
    <aside className="flex h-full w-[320px] flex-col rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
      {/* Header */}
      <div className="border-b border-white/10 p-5">
        <button
          onClick={handleNewChat}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-500/20 py-3 text-white transition hover:bg-blue-500/30"
        >
          <MessageSquarePlus size={18} />

          <span>New Chat</span>
        </button>

        <div className="relative mt-4">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            placeholder="Search..."
            className="w-full rounded-xl border border-white/10 bg-black/20 py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-slate-500"
          />
        </div>
      </div>

      {/* Sessions */}
      <div className="flex-1 overflow-y-auto p-3">
        {sessions.length === 0 && (
          <div className="mt-10 text-center text-sm text-slate-500">
            No conversations yet.
          </div>
        )}

        {sessions.map((session) => (
          <button
            key={session.id}
            onClick={() => openSession(session.id)}
            className={`group mb-2 flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition ${
              sessionId === session.id
                ? "bg-blue-500/20"
                : "hover:bg-white/5"
            }`}
          >
            <div className="overflow-hidden">
              <p className="truncate text-sm text-white">
                {session.title}
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Session #{session.id}
              </p>
            </div>

            <Trash2
              size={16}
              className="opacity-0 transition group-hover:opacity-100 text-red-400"
            />
          </button>
        ))}
      </div>
    </aside>
  );
}