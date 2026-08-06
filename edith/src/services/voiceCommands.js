import voiceEvents from "./voiceEvents";
import voiceManager from "./voiceManager";
import useVoiceStore from "../stores/voiceStore";

class VoiceCommands {
  constructor() {
    this.commands = new Map();

    this.registerDefaults();
  }

  register(name, handler) {
    this.commands.set(name.toLowerCase(), handler);
  }

  unregister(name) {
    this.commands.delete(name.toLowerCase());
  }

  async execute(command, payload = {}) {
    const handler = this.commands.get(command.toLowerCase());

    if (!handler) return false;

    await handler(payload);

    voiceEvents.emit("command:executed", {
      command,
      payload,
    });

    return true;
  }

  registerDefaults() {
    this.register("stop", async () => {
      voiceManager.interrupt();
    });

    this.register("reset", async () => {
      voiceManager.reset();
    });

    this.register("mute", async () => {
      useVoiceStore.getState().setMuted(true);
    });

    this.register("unmute", async () => {
      useVoiceStore.getState().setMuted(false);
    });

    this.register("idle", async () => {
      useVoiceStore.getState().setStatus("idle");
    });

    this.register("listening", async () => {
      useVoiceStore.getState().setStatus("listening");
    });

    this.register("thinking", async () => {
      useVoiceStore.getState().setStatus("thinking");
    });

    this.register("speaking", async () => {
      useVoiceStore.getState().setStatus("speaking");
    });
  }

  list() {
    return [...this.commands.keys()];
  }
}

export default new VoiceCommands();
