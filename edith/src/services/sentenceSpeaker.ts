import ttsService from "./ttsService";

class SentenceSpeaker {
  private buffer = "";

  private enabled = true;

  add(token: string) {
    if (!this.enabled) return;

    this.buffer += token;

    const parts = this.buffer.split(/(?<=[.!?])\s+/);

    while (parts.length > 1) {
      const sentence = parts.shift()?.trim();

      if (sentence) {
        ttsService.speak(sentence);
      }
    }

    this.buffer = parts[0] ?? "";
  }

  flush() {
    const text = this.buffer.trim();

    if (text) {
      ttsService.speak(text);
    }

    this.buffer = "";
  }

  clear() {
    this.buffer = "";
  }

  enable() {
    this.enabled = true;
  }

  disable() {
    this.enabled = false;
  }
}

const sentenceSpeaker = new SentenceSpeaker();

export default sentenceSpeaker;
