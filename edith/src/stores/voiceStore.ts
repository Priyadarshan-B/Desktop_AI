import { create } from "zustand";

export type VoiceStatus =
  | "idle"
  | "listening"
  | "thinking"
  | "executing"
  | "speaking";

export interface VoiceState {
  status: VoiceStatus;

  average: number;
  peak: number;
  bars: number[];

  transcript: string;
  partialTranscript: string;
  response: string;

  isMuted: boolean;
  isConnected: boolean;
  isListening: boolean;
  isSpeaking: boolean;
  isThinking: boolean;

  sessionId: number | null;
  lastActivity: number | null;

  setStatus: (status: VoiceStatus) => void;

  setAverage: (average: number) => void;
  setPeak: (peak: number) => void;
  setBars: (bars: number[]) => void;

  setTranscript: (transcript: string) => void;
  setPartialTranscript: (partialTranscript: string) => void;
  clearTranscript: () => void;

  setResponse: (response: string) => void;
  clearResponse: () => void;

  setMuted: (isMuted: boolean) => void;
  setConnected: (isConnected: boolean) => void;

  setSessionId: (sessionId: number | null) => void;

  resetVoice: () => void;
}

const initialState = {
  status: "idle" as VoiceStatus,

  average: 0,
  peak: 0,
  bars: [] as number[],

  transcript: "",
  partialTranscript: "",
  response: "",

  isMuted: false,
  isConnected: false,
  isListening: false,
  isSpeaking: false,
  isThinking: false,

  sessionId: null as number | null,
  lastActivity: null as number | null,
};

const useVoiceStore = create<VoiceState>((set) => ({
  ...initialState,

  setStatus: (status) =>
    set({
      status,
      isListening: status === "listening",
      isThinking: status === "thinking",
      isSpeaking: status === "speaking",
      lastActivity: Date.now(),
    }),

  setAverage: (average) =>
    set({
      average,
    }),

  setPeak: (peak) =>
    set({
      peak,
    }),

  setBars: (bars) =>
    set({
      bars,
    }),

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
