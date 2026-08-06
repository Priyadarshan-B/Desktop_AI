import api from "./axios";

export interface Session {
  id: number;
  title: string;
}

export async function getSessions(): Promise<Session[]> {
  const { data } = await api.get("/sessions");
  return data;
}

export async function getSessionMessages(sessionId: number) {
  const { data } = await api.get(`/chat/${sessionId}`);
  return data;
}

export async function deleteSession(sessionId: number) {
  const { data } = await api.delete(`/sessions/${sessionId}`);
  return data;
}

export async function renameSession(sessionId: number, title: string) {
  const { data } = await api.put(`/sessions/${sessionId}`, {
    title,
  });

  return data;
}
