class VoiceEvents {
  constructor() {
    this.events = new Map();
  }

  on(event, callback) {
    if (!this.events.has(event)) {
      this.events.set(event, new Set());
    }

    this.events.get(event).add(callback);

    return () => this.off(event, callback);
  }

  once(event, callback) {
    const unsubscribe = this.on(event, (...args) => {
      unsubscribe();
      callback(...args);
    });
  }

  off(event, callback) {
    if (!this.events.has(event)) return;

    this.events.get(event).delete(callback);
  }

  emit(event, payload = null) {
    if (!this.events.has(event)) return;

    this.events.get(event).forEach((callback) => {
      try {
        callback(payload);
      } catch (err) {
        console.error(`Voice Event "${event}"`, err);
      }
    });
  }

  removeAll(event) {
    if (event) {
      this.events.delete(event);
      return;
    }

    this.events.clear();
  }

  listeners(event) {
    return this.events.has(event) ? this.events.get(event).size : 0;
  }
}

export default new VoiceEvents();
