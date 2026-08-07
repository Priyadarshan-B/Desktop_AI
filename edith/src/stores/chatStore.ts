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

  loading: boolean;

  messages: ChatMessage[];

  sessions: ChatSession[];

  // Loading
  setLoading: (loading: boolean) => void;

  // Session
  setSessionId: (id: number | null) => void;

  setSessions: (sessions: ChatSession[]) => void;

  // Messages
  setMessages: (messages: ChatMessage[]) => void;

  clearMessages: () => void;

  addMessage: (message: ChatMessage) => void;

  updateLastAssistantMessage: (token: string) => void;
}

export const useChatStore = create<ChatStore>((set) => ({
  sessionId: null,

  loading: false,

  messages: [],

  sessions: [],

  // -----------------------------------
  // Loading
  // -----------------------------------

  setLoading: (loading) =>
    set({
      loading,
    }),

  // -----------------------------------
  // Session
  // -----------------------------------

  setSessionId: (id) =>
    set({
      sessionId: id,
    }),

  setSessions: (sessions) =>
    set({
      sessions,
    }),

  // -----------------------------------
  // Messages
  // -----------------------------------

  setMessages: (messages) =>
    set({
      messages: [...messages],
    }),

  clearMessages: () =>
    set({
      messages: [],
    }),

  addMessage: (message) =>
    set((state) => ({
      messages: [...state.messages, message],
    })),

  updateLastAssistantMessage: (token) =>
    set((state) => {
      if (state.messages.length === 0) {
        return state;
      }

      const messages = state.messages.map((m) => ({ ...m }));

      const lastIndex = messages.length - 1;

      if (messages[lastIndex].role !== "assistant") {
        return state;
      }

      messages[lastIndex].content += token;

      return {
        messages,
      };
    }),
}));
