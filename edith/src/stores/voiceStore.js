import { create } from "zustand";

const initialState = {
  status: "idle",

  average: 0,
  peak: 0,
  bars: [],

  transcript: "",
  partialTranscript: "",
  response: "",

  isMuted: false,
  isConnected: false,
  isListening: false,
  isSpeaking: false,
  isThinking: false,

  sessionId: null,
  lastActivity: null,
};

const useVoiceStore = create((set) => ({
  ...initialState,

  setStatus: (status) =>
    set(() => ({
      status,
      isListening: status === "listening",
      isThinking: status === "thinking",
      isSpeaking: status === "speaking",
      lastActivity: Date.now(),
    })),

  setAverage: (average) => set({ average }),

  setPeak: (peak) => set({ peak }),

  setBars: (bars) => set({ bars }),

  setTranscript: (transcript) =>
    set({
      transcript,
      lastActivity: Date.now(),
    }),

  setPartialTranscript: (partialTranscript) =>
    set({
      partialTranscript,
    }),

  clearTranscript: () =>
    set({
      transcript: "",
      partialTranscript: "",
    }),

  setResponse: (response) =>
    set({
      response,
      lastActivity: Date.now(),
    }),

  clearResponse: () =>
    set({
      response: "",
    }),

  setMuted: (isMuted) =>
    set({
      isMuted,
    }),

  setConnected: (isConnected) =>
    set({
      isConnected,
    }),

  setSessionId: (sessionId) =>
    set({
      sessionId,
    }),

  resetVoice: () =>
    set({
      ...initialState,
      bars: new Array(48).fill(0),
    }),
}));

export default useVoiceStore;