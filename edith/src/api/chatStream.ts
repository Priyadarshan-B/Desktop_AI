import { API_URL } from "./config";

export interface StreamCallbacks {
  onToken: (text: string) => void;
  onDone: (sessionId: number) => void;
  onError?: (error: unknown) => void;
}

export async function streamChat(
  sessionId: number | null,
  message: string,
  callbacks: StreamCallbacks,
) {
  const response = await fetch(`${API_URL}/chat/stream`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "text/event-stream",
    },
    body: JSON.stringify({
      session_id: sessionId,
      message,
    }),
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  if (!response.body) {
    throw new Error("Streaming not supported.");
  }

  const reader = response.body.getReader();

  const decoder = new TextDecoder();

  let buffer = "";

  while (true) {
    const { value, done } = await reader.read();

    if (value) {
      buffer += decoder.decode(value, {
        stream: !done,
      });

      let separator = buffer.indexOf("\n\n");

      while (separator !== -1) {
        const raw = buffer.slice(0, separator).trim();

        buffer = buffer.slice(separator + 2);

        separator = buffer.indexOf("\n\n");

        if (!raw.startsWith("data:")) continue;

        try {
          const json = JSON.parse(raw.replace(/^data:\s*/, ""));

          switch (json.type) {
            case "token":
              callbacks.onToken(json.content);
              break;

            case "done":
              callbacks.onDone(json.session_id);
              break;

            case "error":
              callbacks.onError?.(json.message);
              break;
          }
        } catch (err) {
          console.error("Invalid SSE:", raw);
        }
      }
    }

    if (done) break;
  }
}
