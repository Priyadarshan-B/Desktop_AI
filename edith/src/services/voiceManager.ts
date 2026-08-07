import voiceRecorder from "./voiceRecorder";
import voiceService from "./voiceService";
import ttsService from "./ttsService";

import useVoiceStore from "../stores/voiceStore";

type SendFunction = (
  text: string,
  options?: {
    skipUserMessage?: boolean;
  },
) => Promise<void>;

class VoiceManager {
  private processing = false;

  private initialized = false;

  private sendMessage: SendFunction | null = null;

  // ============================================
  // Inject Chat Sender
  // ============================================

  setChatSender(send: SendFunction): void {
    this.sendMessage = send;
  }

  // ============================================
  // Initialize
  // ============================================

  initialize(): void {
    if (this.initialized) return;

    this.initialized = true;

    voiceRecorder.onAudio = this.process.bind(this);

    ttsService.onStart = () => {
      useVoiceStore.getState().setStatus("speaking");
    };

    ttsService.onEnd = () => {
      useVoiceStore.getState().setStatus("idle");
    };

    ttsService.onError = () => {
      useVoiceStore.getState().setStatus("idle");
    };
  }

  // ============================================
  // Shutdown
  // ============================================

  shutdown(): void {
    this.interrupt();

    voiceRecorder.onAudio = null;

    ttsService.onStart = null;
    ttsService.onEnd = null;
    ttsService.onError = null;

    this.initialized = false;
  }

  // ============================================
  // Start Listening
  // ============================================

  async startListening(): Promise<void> {
    console.log("VoiceManager.startListening()");

    if (this.processing) return;

    await voiceRecorder.start();
  }

  // ============================================
  // Stop Listening
  // ============================================

  stopListening(): void {
    voiceRecorder.stop();
  }

  // ============================================
  // Process Voice
  // ============================================

  async process(blob: Blob): Promise<void> {
    if (this.processing) return;

    this.processing = true;

    const store = useVoiceStore.getState();

    try {
      store.setStatus("thinking");

      // Speech → Text

      const stt = await voiceService.speechToText(blob);

      const transcript = (stt.text ?? "").trim();
      console.log("🎤 Transcript:", transcript);

      store.setTranscript(transcript);

      if (!transcript) {
        store.setStatus("idle");
        return;
      }

      // Use existing chat pipeline

      if (!this.sendMessage) {
        throw new Error("Chat sender not registered.");
      }

      store.setStatus("executing");
      console.log("📤 Sending:", transcript);

      await this.sendMessage(transcript);

      // TTS will be moved to streamChat next
    } catch (error) {
      console.error("VoiceManager:", error);

      store.setStatus("idle");
    } finally {
      this.processing = false;
    }
  }

  // ============================================
  // Interrupt
  // ============================================

  interrupt(): void {
    voiceRecorder.cancel();

    ttsService.stop();

    this.processing = false;

    useVoiceStore.getState().setStatus("idle");
  }

  // ============================================
  // Toggle
  // ============================================

  async toggleListening(): Promise<void> {
    if (voiceRecorder.isRecording()) {
      this.stopListening();
    } else {
      await this.startListening();
    }
  }

  isProcessing(): boolean {
    return this.processing;
  }

  isInitialized(): boolean {
    return this.initialized;
  }
}

const voiceManager = new VoiceManager();

export default voiceManager;
