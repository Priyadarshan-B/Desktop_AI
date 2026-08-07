import useVoiceStore, { type VoiceStatus } from "../stores/voiceStore";

const STATES: VoiceStatus[] = [
  "idle",
  "listening",
  "thinking",
  "executing",
  "speaking",
];

class VoiceStateMachine {
  private current: VoiceStatus = "idle";

  getState(): VoiceStatus {
    return this.current;
  }

  set(state: VoiceStatus): void {
    if (!STATES.includes(state)) {
      console.warn(`Invalid voice state: ${state}`);
      return;
    }

    this.current = state;

    useVoiceStore.getState().setStatus(state);
  }

  idle(): void {
    this.set("idle");
  }

  listening(): void {
    this.set("listening");
  }

  thinking(): void {
    this.set("thinking");
  }

  executing(): void {
    this.set("executing");
  }

  speaking(): void {
    this.set("speaking");
  }

  is(state: VoiceStatus): boolean {
    return this.current === state;
  }
}

const voiceStateMachine = new VoiceStateMachine();

export default voiceStateMachine;
