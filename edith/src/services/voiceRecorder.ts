import useVoiceStore from "../stores/voiceStore";

class VoiceRecorder {
  private stream: MediaStream | null = null;

  private recorder: MediaRecorder | null = null;

  private recording = false;

  private chunks: Blob[] = [];

  private stopTimer: number | null = null;

  public onAudio: ((blob: Blob) => Promise<void>) | null = null;

  public onStart: (() => void) | null = null;

  public onStop: (() => void) | null = null;

  public onError: ((error: unknown) => void) | null = null;

  async start(): Promise<void> {
    console.log("VoiceRecorder.start()");

    if (this.recording) return;

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });

      console.log("Tracks:", this.stream.getAudioTracks());

      let mimeType = "";

      if (MediaRecorder.isTypeSupported("audio/webm;codecs=opus")) {
        mimeType = "audio/webm;codecs=opus";
      } else if (MediaRecorder.isTypeSupported("audio/webm")) {
        mimeType = "audio/webm";
      } else if (MediaRecorder.isTypeSupported("audio/ogg;codecs=opus")) {
        mimeType = "audio/ogg;codecs=opus";
      }

      console.log("Mime:", mimeType);

      this.recorder = mimeType
        ? new MediaRecorder(this.stream, { mimeType })
        : new MediaRecorder(this.stream);

      this.chunks = [];

      this.recorder.onstart = () => {
        console.log("Recording Started");

        this.recording = true;

        useVoiceStore.getState().setStatus("listening");

        this.onStart?.();
      };

      this.recorder.ondataavailable = (event: BlobEvent) => {
        console.log("Chunk:", event.data.size);

        if (event.data.size > 0) {
          this.chunks.push(event.data);
        }
      };

      this.recorder.onerror = (event) => {
        console.error("Recorder Error:", event);

        this.onError?.(event);
      };

      this.recorder.onstop = async () => {
        console.log("Recording Stopped");

        this.recording = false;

        if (this.stopTimer) {
          clearTimeout(this.stopTimer);
          this.stopTimer = null;
        }

        this.stream?.getTracks().forEach((track) => {
          track.stop();
        });

        const blob = new Blob(this.chunks, {
          type: mimeType || "audio/webm",
        });

        console.log("Blob Size:", blob.size);

        this.chunks = [];

        useVoiceStore.getState().setStatus("thinking");

        this.onStop?.();

        if (blob.size > 0 && this.onAudio) {
          await this.onAudio(blob);
        }
      };

      // Emit chunks every 250 ms
      this.recorder.start(250);

      this.stopTimer = window.setTimeout(() => {
        this.stop();
      }, 5000);
    } catch (error) {
      console.error(error);

      useVoiceStore.getState().setStatus("idle");

      this.onError?.(error);
    }
  }

  stop(): void {
    if (!this.recorder) return;

    if (this.recorder.state !== "inactive") {
      this.recorder.stop();
    }
  }

  cancel(): void {
    if (this.stopTimer) {
      clearTimeout(this.stopTimer);
      this.stopTimer = null;
    }

    this.chunks = [];

    if (this.recorder && this.recorder.state !== "inactive") {
      this.recorder.stop();
    }

    this.stream?.getTracks().forEach((track) => {
      track.stop();
    });

    this.recording = false;

    useVoiceStore.getState().setStatus("idle");
  }

  isRecording(): boolean {
    return this.recording;
  }
}

export default new VoiceRecorder();
