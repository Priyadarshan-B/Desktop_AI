import { useCallback } from "react";

import { useChatStore } from "../stores/chatStore";
import { getSessions, getSessionMessages } from "../api/session";

export default function useSessions() {
  const { setSessions, setMessages, setSessionId, setLoading } = useChatStore();

  const refresh = useCallback(async () => {
    setLoading(true);

    try {
      const sessions = await getSessions();
      setSessions(sessions);
    } finally {
      setLoading(false);
    }
  }, []);

  const openSession = useCallback(async (id: number) => {
    setLoading(true);

    try {
      const result = await getSessionMessages(id);

      setSessionId(id);
      setMessages(result.messages ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    refresh,
    openSession,
  };
}
