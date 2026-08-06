export class VoiceAnalyzer {
  constructor() {
    this.audioContext = null;
    this.analyser = null;
    this.source = null;

    this.dataArray = null;
    this.bufferLength = 0;

    this.animationFrame = null;
    this.callbacks = [];
  }

  async connect(stream) {
    this.disconnect();

    this.audioContext = new (
      window.AudioContext || window.webkitAudioContext
    )();

    this.source = this.audioContext.createMediaStreamSource(stream);

    this.analyser = this.audioContext.createAnalyser();
    this.analyser.fftSize = 1024;
    this.analyser.smoothingTimeConstant = 0.85;

    this.bufferLength = this.analyser.frequencyBinCount;
    this.dataArray = new Uint8Array(this.bufferLength);

    this.source.connect(this.analyser);

    this.startLoop();
  }

  startLoop() {
    const update = () => {
      if (!this.analyser) return;

      this.analyser.getByteFrequencyData(this.dataArray);

      let sum = 0;
      let peak = 0;

      for (let i = 0; i < this.bufferLength; i++) {
        const value = this.dataArray[i];

        sum += value;

        if (value > peak) {
          peak = value;
        }
      }

      const average = sum / this.bufferLength;

      const normalizedAverage = average / 255;
      const normalizedPeak = peak / 255;

      this.callbacks.forEach((callback) =>
        callback({
          average: normalizedAverage,
          peak: normalizedPeak,
          frequencies: this.dataArray,
        }),
      );

      this.animationFrame = requestAnimationFrame(update);
    };

    update();
  }

  onUpdate(callback) {
    if (typeof callback === "function") {
      this.callbacks.push(callback);
    }

    return () => {
      this.callbacks = this.callbacks.filter((cb) => cb !== callback);
    };
  }

  disconnect() {
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
      this.animationFrame = null;
    }

    if (this.source) {
      try {
        this.source.disconnect();
      } catch (_) {}
      this.source = null;
    }

    if (this.analyser) {
      try {
        this.analyser.disconnect();
      } catch (_) {}
      this.analyser = null;
    }

    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }

    this.dataArray = null;
    this.bufferLength = 0;
    this.callbacks = [];
  }

  getAverageVolume() {
    if (!this.dataArray) return 0;

    let total = 0;

    for (let i = 0; i < this.bufferLength; i++) {
      total += this.dataArray[i];
    }

    return total / this.bufferLength / 255;
  }

  getFrequencyData() {
    if (!this.dataArray) return [];

    return Array.from(this.dataArray);
  }
}
