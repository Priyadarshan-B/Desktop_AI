type VoiceEventCallback<T = unknown> = (payload: T) => void;

class VoiceEvents {
  private events = new Map<string, Set<VoiceEventCallback>>();

  on<T = unknown>(event: string, callback: VoiceEventCallback<T>): () => void {
    if (!this.events.has(event)) {
      this.events.set(event, new Set());
    }

    this.events.get(event)!.add(callback as VoiceEventCallback);

    return () => this.off(event, callback);
  }

  once<T = unknown>(event: string, callback: VoiceEventCallback<T>): void {
    const unsubscribe = this.on(event, (payload: T) => {
      unsubscribe();

      callback(payload);
    });
  }

  off<T = unknown>(event: string, callback: VoiceEventCallback<T>): void {
    this.events.get(event)?.delete(callback as VoiceEventCallback);
  }

  emit<T = unknown>(event: string, payload?: T): void {
    const listeners = this.events.get(event);

    if (!listeners) return;

    listeners.forEach((callback) => {
      try {
        callback(payload);
      } catch (err) {
        console.error(`Voice Event "${event}"`, err);
      }
    });
  }

  removeAll(event?: string): void {
    if (event) {
      this.events.delete(event);
      return;
    }

    this.events.clear();
  }

  listeners(event: string): number {
    return this.events.get(event)?.size ?? 0;
  }

  has(event: string): boolean {
    return this.events.has(event);
  }
}

const voiceEvents = new VoiceEvents();

export default voiceEvents;
