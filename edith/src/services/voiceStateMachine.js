import useVoiceStore from "../stores/voiceStore";

const STATES = ["idle", "listening", "thinking", "executing", "speaking"];

class VoiceStateMachine {
  constructor() {
    this.current = "idle";
  }

  getState() {
    return this.current;
  }

  set(state) {
    if (!STATES.includes(state)) {
      console.warn(`Invalid voice state: ${state}`);
      return;
    }

    this.current = state;
    useVoiceStore.getState().setStatus(state);
  }

  idle() {
    this.set("idle");
  }

  listening() {
    this.set("listening");
  }

  thinking() {
    this.set("thinking");
  }

  executing() {
    this.set("executing");
  }

  speaking() {
    this.set("speaking");
  }

  is(state) {
    return this.current === state;
  }
}

export default new VoiceStateMachine();
