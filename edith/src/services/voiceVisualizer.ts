class VoiceVisualizer {
  private audioContext: AudioContext | null = null;

  private analyser: AnalyserNode | null = null;

  private source: MediaStreamAudioSourceNode | null = null;

  private animationId: number | null = null;

  async connect(stream: MediaStream): Promise<void> {
    await this.disconnect();

    this.audioContext = new AudioContext();

    this.source = this.audioContext.createMediaStreamSource(stream);

    this.analyser = this.audioContext.createAnalyser();

    this.analyser.fftSize = 128;
    this.analyser.smoothingTimeConstant = 0.8;

    this.source.connect(this.analyser);
  }

  start(callback: (bars: number[]) => void): void {
    if (!this.analyser) return;

    // Local buffer (avoids TS generic issues)
    const data = new Uint8Array(this.analyser.frequencyBinCount);

    const update = () => {
      if (!this.analyser) return;

      this.analyser.getByteFrequencyData(data);

      const bars = Array.from(data, (value) => value / 255);

      callback(bars);

      this.animationId = requestAnimationFrame(update);
    };

    update();
  }

  stop(): void {
    if (this.animationId !== null) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }

  async disconnect(): Promise<void> {
    this.stop();

    if (this.source) {
      this.source.disconnect();
      this.source = null;
    }

    this.analyser = null;

    if (this.audioContext) {
      await this.audioContext.close();
      this.audioContext = null;
    }
  }

  isConnected(): boolean {
    return this.audioContext !== null;
  }

  getAnalyser(): AnalyserNode | null {
    return this.analyser;
  }
}

const voiceVisualizer = new VoiceVisualizer();

export default voiceVisualizer;
