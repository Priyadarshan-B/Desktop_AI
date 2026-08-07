import { useEffect, useMemo, useState } from "react";
import { Search, Plus, MessageSquare, Clock3 } from "lucide-react";

import { getSessions } from "../../api/session";
import useChat from "../../hooks/useChat";
import { useChatStore } from "../../stores/chatStore";

export default function RecentChats() {
  const { sessions, sessionId, setSessionId, clearMessages, setSessions } =
    useChatStore();

  const { loadConversation } = useChat();

  const [search, setSearch] = useState("");

  async function refresh() {
    try {
      const data = await getSessions();

      setSessions(data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  const filtered = useMemo(() => {
    if (!search.trim()) return sessions;

    return sessions.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase()),
    );
  }, [sessions, search]);

  function newChat() {
    setSessionId(null);
    clearMessages();
  }

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0B1018]/80 backdrop-blur-xl">
      {/* Header */}

      <div className="border-b border-white/10 p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">Conversations</h2>

            <p className="mt-1 text-xs text-slate-500">
              {sessions.length} Chats
            </p>
          </div>

          <button
            onClick={newChat}
            className="rounded-xl bg-cyan-500 p-2 transition hover:bg-cyan-400"
          >
            <Plus size={18} className="text-white" />
          </button>
        </div>

        {/* Search */}

        <div className="relative mt-5">
          <Search
            size={16}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search conversation..."
            className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-slate-500"
          />
        </div>
      </div>

      {/* Conversation List */}

      <div className="scrollbar-none flex-1 overflow-y-auto p-3">
        {filtered.length === 0 && (
          <div className="mt-16 text-center">
            <MessageSquare size={34} className="mx-auto text-slate-600" />

            <p className="mt-4 text-slate-500">No conversations</p>
          </div>
        )}

        {filtered.map((session) => (
          <button
            key={session.id}
            onClick={() => loadConversation(session.id)}
            className={`mb-2 w-full rounded-2xl border p-4 text-left transition ${
              session.id === sessionId
                ? "border-cyan-500/30 bg-cyan-500/10"
                : "border-transparent bg-white/5 hover:bg-white/10"
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="mt-1">
                <MessageSquare size={18} className="text-cyan-400" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-white">
                  {session.title}
                </p>

                <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                  <Clock3 size={12} />
                  Session #{session.id}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
