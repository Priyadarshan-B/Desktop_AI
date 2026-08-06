import { useCallback } from "react";

import { sendMessage, getConversation } from "../api/chat";
import { getSessions } from "../api/session";

import { useChatStore } from "../stores/chatStore";

export default function useChat() {
  const {
    sessionId,
    messages,
    addMessage,
    setMessages,
    setSessionId,
    setLoading,
    setSessions,
  } = useChatStore();

  const send = useCallback(
    async (text: string) => {
      const message = text.trim();

      if (!message) return;

      addMessage({
        role: "user",
        content: message,
      });

      setLoading(true);

      try {
        const result = await sendMessage(sessionId, message);

        if (result.session_id) {
          setSessionId(result.session_id);
        }

        addMessage({
          role: "assistant",
          content: result.response,
        });

        const sessions = await getSessions();

        setSessions(sessions);

        return result;
      } catch (error) {
        console.error("Failed to send message:", error);
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [sessionId, addMessage, setLoading, setSessionId, setSessions],
  );

  const loadConversation = useCallback(
    async (id: number) => {
      setLoading(true);

      try {
        const result = await getConversation(id);

        setMessages(result.messages ?? []);

        setSessionId(id);

        return result;
      } catch (error) {
        console.error("Failed to load conversation:", error);
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [setLoading, setMessages, setSessionId],
  );

  return {
    sessionId,
    messages,
    send,
    loadConversation,
  };
}
