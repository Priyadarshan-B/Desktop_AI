import voiceEvents from "./voiceEvents";
import voiceManager from "./voiceManager";
import useVoiceStore from "../stores/voiceStore";

type VoiceCommandHandler = (
  payload?: Record<string, unknown>,
) => void | Promise<void>;

class VoiceCommands {
  private commands = new Map<string, VoiceCommandHandler>();

  constructor() {
    this.registerDefaults();
  }

  register(name: string, handler: VoiceCommandHandler): void {
    this.commands.set(name.toLowerCase(), handler);
  }

  unregister(name: string): void {
    this.commands.delete(name.toLowerCase());
  }

  async execute(
    command: string,
    payload: Record<string, unknown> = {},
  ): Promise<boolean> {
    const handler = this.commands.get(command.toLowerCase());

    if (!handler) {
      return false;
    }

    await handler(payload);

    voiceEvents.emit("command:executed", {
      command,
      payload,
    });

    return true;
  }

  private registerDefaults(): void {
    this.register("stop", async () => {
      voiceManager.interrupt();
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

    this.register("executing", async () => {
      useVoiceStore.getState().setStatus("executing");
    });

    this.register("speaking", async () => {
      useVoiceStore.getState().setStatus("speaking");
    });
  }

  list(): string[] {
    return [...this.commands.keys()];
  }

  has(command: string): boolean {
    return this.commands.has(command.toLowerCase());
  }

  clear(): void {
    this.commands.clear();
  }
}

const voiceCommands = new VoiceCommands();

export default voiceCommands;
