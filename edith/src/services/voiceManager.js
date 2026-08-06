import voiceRecorder from "./voiceRecorder";
import voiceService from "./voiceService";
import audioPlayer from "./audioPlayer";

import useVoiceStore from "../stores/voiceStore";

class VoiceManager {
  constructor() {
    this.processing = false;
    this.initialized = false;
  }

  initialize() {
    if (this.initialized) return;

    this.initialized = true;

    voiceRecorder.onAudio = (blob) => this.process(blob);

    audioPlayer.onStart = () => {
      useVoiceStore.getState().setStatus("speaking");
    };

    audioPlayer.onEnd = () => {
      useVoiceStore.getState().setStatus("idle");
    };

    audioPlayer.onError = () => {
      useVoiceStore.getState().setStatus("idle");
    };
  }

  shutdown() {
    this.interrupt();
    this.initialized = false;
  }

  async startListening() {
    if (this.processing) return;

    await voiceRecorder.start();
  }

  stopListening() {
    voiceRecorder.stop();
  }

  async process(blob) {
    if (this.processing) return;

    this.processing = true;

    const store = useVoiceStore.getState();

    try {
      store.setStatus("thinking");

      const stt = await voiceService.speechToText(blob);

      const transcript = (stt.text || "").trim();

      store.setTranscript(transcript);

      if (!transcript) {
        store.setStatus("idle");
        return;
      }

      const chat = await voiceService.ask(transcript);

      const response = (chat.response || "").trim();

      store.setResponse(response);

      if (!response) {
        store.setStatus("idle");
        return;
      }

      store.setStatus("executing");

      const speechBlob = await voiceService.textToSpeech(response);

      await audioPlayer.play(speechBlob);
    } catch (error) {
      console.error("VoiceManager:", error);

      store.setStatus("idle");
    } finally {
      this.processing = false;
    }
  }

  interrupt() {
    voiceRecorder.cancel();

    audioPlayer.stop();

    this.processing = false;

    useVoiceStore.getState().setStatus("idle");
  }

  async toggleListening() {
    if (voiceRecorder.isRecording()) {
      this.stopListening();
    } else {
      await this.startListening();
    }
  }
}

export default new VoiceManager();
