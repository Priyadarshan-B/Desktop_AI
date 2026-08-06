import axios from "axios";
import useVoiceStore from "../stores/voiceStore";

const API = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const api = axios.create({
  baseURL: API,
  timeout: 120000,
});

class VoiceService {
  async speechToText(audioBlob) {
    const form = new FormData();
    form.append("audio", audioBlob, "speech.webm");

    const { data } = await api.post("/voice/stt", form, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    if (data.partial) {
      useVoiceStore.getState().setPartialTranscript(data.partial);
    }

    return data;
  }

  async ask(message) {
    const store = useVoiceStore.getState();

    const { data } = await api.post("/chat", {
      session_id: store.sessionId,
      message,
    });

    if (data.session_id) {
      store.setSessionId(data.session_id);
    }

    if (data.response) {
      store.setResponse(data.response);
    }

    return data;
  }

  async textToSpeech(text) {
    const response = await api.post(
      "/voice/tts",
      {
        text,
      },
      {
        responseType: "blob",
      },
    );

    return response.data;
  }

  async interrupt() {
    try {
      await api.post("/voice/interrupt");
    } catch (_) {}
  }

  async health() {
    const { data } = await api.get("/health");
    return data;
  }
}

export default new VoiceService();
