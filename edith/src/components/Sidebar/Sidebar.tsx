import {
    BrainCircuit,
    Cpu,
    Folder,
    MessageSquare,
    Plus,
    Settings,
} from "lucide-react";

import { useEffect } from "react";

import { getSessions } from "../../api/session";

import { useChatStore } from "../../stores/chatStore";

export default function Sidebar() {

    const {

        sessions,

        setSessions,

        sessionId,

        setSessionId,

        clearMessages,

    } = useChatStore();

    useEffect(() => {

        loadSessions();

    }, []);

    async function loadSessions() {

        try {

            const data = await getSessions();

            setSessions(data);

        }

        catch (err) {

            console.log(err);

        }

    }

    return (

        <aside className="w-72 bg-zinc-900 border-r border-zinc-800 flex flex-col">

            <div className="p-5">

                <button

                    onClick={() => {

                        setSessionId(null);

                        clearMessages();

                    }}

                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 hover:bg-blue-500 transition"

                >

                    <Plus size={18} />

                    New Chat

                </button>

            </div>

            <div className="px-4">

                <p className="text-zinc-500 uppercase text-xs mb-3">

                    Workspace

                </p>

                <nav className="space-y-2">

                    <SidebarItem
                        icon={<MessageSquare size={18} />}
                        text="Chats"
                    />

                    <SidebarItem
                        icon={<BrainCircuit size={18} />}
                        text="Memory"
                    />

                    <SidebarItem
                        icon={<Folder size={18} />}
                        text="Files"
                    />

                    <SidebarItem
                        icon={<Cpu size={18} />}
                        text="System"
                    />

                    <SidebarItem
                        icon={<Settings size={18} />}
                        text="Settings"
                    />

                </nav>

            </div>

            <div className="mt-8 flex-1 overflow-y-auto px-4">

                <p className="text-zinc-500 uppercase text-xs mb-3">

                    Recent Chats

                </p>

                <div className="space-y-2">

                    {

                        sessions.map((chat) => (

                            <button

                                key={chat.id}

                                onClick={() =>

                                    setSessionId(chat.id)

                                }

                                className={`

                                    w-full

                                    rounded-lg

                                    px-4

                                    py-3

                                    text-left

                                    transition

                                    ${

                                        sessionId === chat.id

                                            ? "bg-blue-600 text-white"

                                            : "bg-zinc-800 hover:bg-zinc-700"

                                    }

                                `}

                            >

                                {chat.title}

                            </button>

                        ))

                    }

                </div>

            </div>

        </aside>

    );

}

function SidebarItem({

    icon,

    text,

}: {

    icon: React.ReactNode;

    text: string;

}) {

    return (

        <button

            className="w-full flex items-center gap-3 rounded-lg px-4 py-3 text-zinc-300 hover:bg-zinc-800 transition"

        >

            {icon}

            {text}

        </button>

    );

}