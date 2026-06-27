import { create } from "zustand";

export interface ChatMessage {
    role: "user" | "assistant";
    content: string;
}

export interface ChatSession {
    id: number;
    title: string;
}

interface ChatStore {

    sessionId: number | null;

    sessions: ChatSession[];

    messages: ChatMessage[];

    loading: boolean;

    setSessionId: (id: number | null) => void;

    setSessions: (sessions: ChatSession[]) => void;

    setMessages: (messages: ChatMessage[]) => void;

    addMessage: (message: ChatMessage) => void;

    clearMessages: () => void;

    setLoading: (value: boolean) => void;

}

export const useChatStore = create<ChatStore>((set) => ({

    sessionId: null,

    sessions: [],

    messages: [],

    loading: false,

    setSessionId: (id) =>
        set({
            sessionId: id,
        }),

    setSessions: (sessions) =>
        set({
            sessions,
        }),

    setMessages: (messages) =>
        set({
            messages,
        }),

    addMessage: (message) =>
        set((state) => ({
            messages: [...state.messages, message],
        })),

    clearMessages: () =>
        set({
            messages: [],
        }),

    setLoading: (value) =>
        set({
            loading: value,
        }),

}));