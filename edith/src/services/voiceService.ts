import axios, { AxiosInstance } from "axios";

import useVoiceStore from "../stores/voiceStore";

const API = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const api: AxiosInstance = axios.create({
  baseURL: API,
  timeout: 120000,
});

export interface SpeechToTextResponse {
  text: string;
  partial?: string;
}

export interface ChatResponse {
  session_id: number;
  response: string;
}

export interface HealthResponse {
  status: string;
  [key: string]: unknown;
}

class VoiceService {
  async speechToText(audioBlob: Blob): Promise<SpeechToTextResponse> {
    const form = new FormData();

    form.append("audio", audioBlob, "speech.webm");

    const { data } = await api.post<SpeechToTextResponse>("/voice/stt", form, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    if (data.partial) {
      useVoiceStore.getState().setPartialTranscript(data.partial);
    }

    return data;
  }

  async ask(message: string): Promise<ChatResponse> {
    const store = useVoiceStore.getState();

    const { data } = await api.post<ChatResponse>("/chat", {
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

  async textToSpeech(text: string): Promise<Blob> {
    const response = await api.post(
      "/voice/tts",
      {
        text,
      },
      {
        responseType: "blob",
      },
    );

    return response.data as Blob;
  }

  async interrupt(): Promise<void> {
    try {
      await api.post("/voice/interrupt");
    } catch (error) {
      console.error("Interrupt failed:", error);
    }
  }

  async health(): Promise<HealthResponse> {
    const { data } = await api.get<HealthResponse>("/health");

    return data;
  }
}

const voiceService = new VoiceService();

export default voiceService;
