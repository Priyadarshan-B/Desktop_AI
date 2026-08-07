class TTSService {
  private voice: SpeechSynthesisVoice | null = null;

  public onStart: (() => void) | null = null;

  public onEnd: (() => void) | null = null;

  public onError: ((error: unknown) => void) | null = null;

  speak(text: string): void {
    if (!("speechSynthesis" in window)) return;

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.rate = 1;

    utterance.pitch = 1;

    utterance.volume = 1;

    if (this.voice) {
      utterance.voice = this.voice;
    }

    utterance.onstart = () => {
      this.onStart?.();
    };

    utterance.onend = () => {
      this.onEnd?.();
    };

    utterance.onerror = (event) => {
      this.onError?.(event);
    };

    window.speechSynthesis.speak(utterance);
  }

  stop(): void {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();
  }

  getVoices(): SpeechSynthesisVoice[] {
    if (!("speechSynthesis" in window)) return [];

    return window.speechSynthesis.getVoices();
  }

  setVoice(voice: SpeechSynthesisVoice): void {
    this.voice = voice;
  }

  getVoice(): SpeechSynthesisVoice | null {
    return this.voice;
  }

  isSupported(): boolean {
    return "speechSynthesis" in window;
  }
}

const ttsService = new TTSService();

export default ttsService;