import useVoiceStore from "../stores/voiceStore";

class VoiceRecorder {
  constructor() {
    this.stream = null;
    this.recorder = null;

    this.recording = false;
    this.chunks = [];

    this.onAudio = null;
    this.onStart = null;
    this.onStop = null;
    this.onError = null;
  }

  async start() {
    if (this.recording) return;

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });

      this.recorder = new MediaRecorder(this.stream, {
        mimeType: MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
          ? "audio/webm;codecs=opus"
          : "audio/webm",
      });

      this.chunks = [];

      this.recorder.onstart = () => {
        this.recording = true;

        useVoiceStore.getState().setStatus("listening");

        this.onStart?.();
      };

      this.recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          this.chunks.push(event.data);
        }
      };

      this.recorder.onerror = (event) => {
        this.onError?.(event.error);
      };

      this.recorder.onstop = async () => {
        this.recording = false;

        this.stream?.getTracks().forEach((track) => track.stop());

        const blob = new Blob(this.chunks, {
          type: this.recorder.mimeType,
        });

        this.chunks = [];

        useVoiceStore.getState().setStatus("thinking");

        this.onStop?.();

        if (blob.size && this.onAudio) {
          await this.onAudio(blob);
        }
      };

      this.recorder.start();
    } catch (err) {
      console.error(err);

      useVoiceStore.getState().setStatus("idle");

      this.onError?.(err);
    }
  }

  stop() {
    if (!this.recorder) return;

    if (this.recorder.state !== "inactive") {
      this.recorder.stop();
    }
  }

  cancel() {
    this.chunks = [];

    if (this.recorder && this.recorder.state !== "inactive") {
      this.recorder.stop();
    }

    this.stream?.getTracks().forEach((track) => track.stop());

    this.recording = false;

    useVoiceStore.getState().setStatus("idle");
  }

  isRecording() {
    return this.recording;
  }
}

export default new VoiceRecorder();
