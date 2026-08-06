import useVoiceStore from "../stores/voiceStore";

class AudioPlayer {
  constructor() {
    this.audio = null;
    this.url = null;

    this.queue = [];
    this.playing = false;

    this.onStart = null;
    this.onEnd = null;
    this.onError = null;
  }

  async play(blob) {
    this.queue.push(blob);

    if (this.playing) return;

    await this.playNext();
  }

  async playNext() {
    if (this.queue.length === 0) {
      this.playing = false;
      useVoiceStore.getState().setStatus("idle");
      return;
    }

    this.playing = true;

    const blob = this.queue.shift();

    this.cleanup();

    this.url = URL.createObjectURL(blob);
    this.audio = new Audio(this.url);

    this.audio.onplay = () => {
      useVoiceStore.getState().setStatus("speaking");
      this.onStart?.();
    };

    this.audio.onended = async () => {
      this.onEnd?.();
      this.cleanup();
      await this.playNext();
    };

    this.audio.onerror = async (err) => {
      console.error(err);

      this.onError?.(err);

      this.cleanup();
      await this.playNext();
    };

    await this.audio.play();
  }

  pause() {
    if (!this.audio) return;

    this.audio.pause();
  }

  async resume() {
    if (!this.audio) return;

    await this.audio.play();
  }

  stop() {
    this.queue = [];

    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
    }

    this.cleanup();

    this.playing = false;

    useVoiceStore.getState().setStatus("idle");
  }

  cleanup() {
    if (this.audio) {
      this.audio.onplay = null;
      this.audio.onended = null;
      this.audio.onerror = null;
    }

    if (this.url) {
      URL.revokeObjectURL(this.url);
      this.url = null;
    }

    this.audio = null;
  }

  isPlaying() {
    return this.playing;
  }

  clearQueue() {
    this.queue = [];
  }

  queueLength() {
    return this.queue.length;
  }
}

export default new AudioPlayer();