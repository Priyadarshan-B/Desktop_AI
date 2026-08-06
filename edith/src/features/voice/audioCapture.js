export class AudioCapture {
  constructor(events = {}) {
    this.events = events;
    this.mediaRecorder = null;
    this.stream = null;
  }

  async start() {
    if (this.mediaRecorder && this.mediaRecorder.state === "recording") {
      return;
    }

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });

      const mimeType = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
        ? "audio/webm;codecs=opus"
        : "audio/webm";

      this.mediaRecorder = new MediaRecorder(this.stream, {
        mimeType,
      });

      this.mediaRecorder.onstart = () => {
        this.events.onStart && this.events.onStart();
      };

      this.mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          this.events.onData && this.events.onData(event.data);
        }
      };

      this.mediaRecorder.onerror = (event) => {
        this.events.onError &&
          this.events.onError(
            new Error(event.error?.message || "Audio recording failed"),
          );
      };

      this.mediaRecorder.onstop = () => {
        this.events.onStop && this.events.onStop();

        if (this.stream) {
          this.stream.getTracks().forEach((track) => track.stop());
          this.stream = null;
        }
      };

      // Emit audio chunks every 250ms
      this.mediaRecorder.start(250);
    } catch (error) {
      this.events.onError && this.events.onError(error);
    }
  }

  stop() {
    if (!this.mediaRecorder) return;

    if (this.mediaRecorder.state !== "inactive") {
      this.mediaRecorder.stop();
    }
  }

  isRecording() {
    return this.mediaRecorder && this.mediaRecorder.state === "recording";
  }

  getStream() {
    return this.stream;
  }
}
