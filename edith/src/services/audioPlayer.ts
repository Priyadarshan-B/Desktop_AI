import useVoiceStore from "../stores/voiceStore";

class AudioPlayer {
  private audio: HTMLAudioElement | null = null;

  private url: string | null = null;

  private queue: Blob[] = [];

  private playing = false;

  public onStart: (() => void) | null = null;

  public onEnd: (() => void) | null = null;

  public onError: ((error: unknown) => void) | null = null;

  async play(blob: Blob): Promise<void> {
    this.queue.push(blob);

    if (this.playing) return;

    await this.playNext();
  }

  private async playNext(): Promise<void> {
    if (this.queue.length === 0) {
      this.playing = false;

      useVoiceStore.getState().setStatus("idle");

      return;
    }

    this.playing = true;

    const blob = this.queue.shift();

    if (!blob) return;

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

    this.audio.onerror = async (event) => {
      console.error(event);

      this.onError?.(event);

      this.cleanup();

      await this.playNext();
    };

    await this.audio.play();
  }

  pause(): void {
    this.audio?.pause();
  }

  async resume(): Promise<void> {
    if (!this.audio) return;

    await this.audio.play();
  }

  stop(): void {
    this.queue = [];

    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
    }

    this.cleanup();

    this.playing = false;

    useVoiceStore.getState().setStatus("idle");
  }

  private cleanup(): void {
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

  isPlaying(): boolean {
    return this.playing;
  }

  clearQueue(): void {
    this.queue = [];
  }

  queueLength(): number {
    return this.queue.length;
  }
}

const audioPlayer = new AudioPlayer();

export default audioPlayer;
