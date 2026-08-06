import api from "./axios";

export async function sendMessage(
  sessionId: number | null,
  message: string
) {
  const response = await api.post("/chat", {
    session_id: sessionId,
    message,
  });

  return response.data;
}

export async function getConversation(
  sessionId: number
) {
  const response = await api.get(
    `/chat/${sessionId}`
  );

  return response.data;
}