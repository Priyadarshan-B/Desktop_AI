import Header from "../components/Header/Header";

import ChatWindow from "../components/Console/ChatWindow";
import ChatConsole from "../components/Console/ChatConsole";

import SystemPanel from "../components/Systems/SystemPanel";
import RecentChats from "../components/Chat/RecentChats";
import ActivityPanel from "../components/Activity/ActivityPanel";

export default function Home() {
  return (
    <div className="flex h-full flex-1 flex-col overflow-hidden p-7">
      {/* ================= Header ================= */}

      <div className="shrink-0">
        <Header />
      </div>

      {/* ================= Body ================= */}

      <div className="mt-6 flex min-h-0 flex-1 gap-6">
        {/* ================================================= */}
        {/* LEFT SIDE */}
        {/* ================================================= */}

        <section className="flex min-w-0 flex-1 flex-col">
          {/* Conversation */}

          <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0B1018]/70 backdrop-blur-xl">
            <ChatWindow />
          </div>

          {/* Input */}

          <div className="mt-5 shrink-0">
            <ChatConsole />
          </div>
        </section>

        {/* ================================================= */}
        {/* RIGHT SIDE */}
        {/* ================================================= */}

        <aside className="flex w-[340px] shrink-0 flex-col gap-5 overflow-hidden">
          {/* System */}

          <div className="h-[340px] shrink-0">
            <SystemPanel />
          </div>

          {/* Chats */}

          <div className="min-h-0 flex-1">
            <RecentChats />
          </div>

          {/* Activity */}

          <div className="h-[220px] shrink-0">
            <ActivityPanel />
          </div>
        </aside>
      </div>
    </div>
  );
}
