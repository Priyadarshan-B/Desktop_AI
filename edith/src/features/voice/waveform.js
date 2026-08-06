export class Waveform {
  constructor(size = 64) {
    this.size = size;
    this.samples = new Array(size).fill(0);
  }

  push(value) {
    const v = Math.max(0, Math.min(1, value));

    this.samples.push(v);

    if (this.samples.length > this.size) {
      this.samples.shift();
    }

    return this.samples;
  }

  clear() {
    this.samples.fill(0);
  }

  get() {
    return [...this.samples];
  }

  getBars(barCount = 32) {
    if (barCount <= 0) return [];

    const chunkSize = this.samples.length / barCount;
    const bars = [];

    for (let i = 0; i < barCount; i++) {
      const start = Math.floor(i * chunkSize);
      const end = Math.floor((i + 1) * chunkSize);

      let max = 0;

      for (let j = start; j < end; j++) {
        if (this.samples[j] > max) {
          max = this.samples[j];
        }
      }

      bars.push(max);
    }

    return bars;
  }

  getSmoothBars(barCount = 32) {
    const bars = this.getBars(barCount);

    return bars.map((value, index) => {
      const prev = bars[index - 1] ?? value;
      const next = bars[index + 1] ?? value;

      return (prev + value + next) / 3;
    });
  }
}
