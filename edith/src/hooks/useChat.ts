import { useCallback } from "react";

import { streamChat } from "../api/chatStream";
import { getConversation } from "../api/chat";
import { getSessions } from "../api/session";

import { useChatStore } from "../stores/chatStore";

import sentenceSpeaker from "../services/sentenceSpeaker";

export default function useChat() {
  const {
    sessionId,
    messages,

    addMessage,
    updateLastAssistantMessage,

    setMessages,
    setSessionId,
    setLoading,
    setSessions,
  } = useChatStore();

  // =====================================================
  // Shared Send Function (Keyboard + Voice)
  // =====================================================

  const send = useCallback(
    async (
      text: string,
      options?: {
        skipUserMessage?: boolean;
      },
    ) => {
      if (!text.trim()) return;

      sentenceSpeaker.clear();

      if (!options?.skipUserMessage) {
        addMessage({
          role: "user",
          content: text,
        });
      }

      addMessage({
        role: "assistant",
        content: "",
      });

      setLoading(true);

      try {
        await streamChat(sessionId, text, {
          onToken(token) {
            updateLastAssistantMessage(token);

            sentenceSpeaker.add(token);
          },

          async onDone(id) {
            sentenceSpeaker.flush();

            setSessionId(id);

            const sessions = await getSessions();

            setSessions(sessions);

            setLoading(false);
          },

          onError(error) {
            console.error(error);

            sentenceSpeaker.clear();

            setLoading(false);
          },
        });
      } catch (err) {
        console.error(err);

        sentenceSpeaker.clear();

        setLoading(false);
      }
    },
    [sessionId],
  );

  // =====================================================
  // Load Conversation
  // =====================================================

  const loadConversation = useCallback(async (id: number) => {
    setLoading(true);

    try {
      const result = await getConversation(id);

      setMessages(result.messages ?? []);

      setSessionId(id);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    sessionId,
    messages,

    send,

    loadConversation,
  };
}
