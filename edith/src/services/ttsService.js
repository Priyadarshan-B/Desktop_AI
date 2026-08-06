class TTSService {
  constructor() {
    this.voice = null;
  }

  speak(text) {
    if (!window.speechSynthesis) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;

    if (this.voice) {
      utterance.voice = this.voice;
    }

    window.speechSynthesis.speak(utterance);
  }

  stop() {
    window.speechSynthesis.cancel();
  }

  getVoices() {
    return window.speechSynthesis.getVoices();
  }

  setVoice(voice) {
    this.voice = voice;
  }
}

export default new TTSService();
