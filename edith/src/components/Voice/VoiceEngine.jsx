import { useEffect } from "react";

import VoiceBootstrap from "./VoiceBootstrap";
import VoiceController from "./VoiceController";
import VoiceContainer from "./VoiceContainer";

import voiceEvents from "../../services/voiceEvents";
import voiceStateMachine from "../../services/voiceStateMachine";
import useVoiceStore from "../../stores/voiceStore";

export default function VoiceEngine() {
  const status = useVoiceStore((state) => state.status);

  useEffect(() => {
    switch (status) {
      case "idle":
        voiceEvents.emit("voice:idle");
        break;

      case "listening":
        voiceEvents.emit("voice:listening");
        break;

      case "thinking":
        voiceEvents.emit("voice:thinking");
        break;

      case "executing":
        voiceEvents.emit("voice:executing");
        break;

      case "speaking":
        voiceEvents.emit("voice:speaking");
        break;

      default:
        break;
    }
  }, [status]);

  useEffect(() => {
    const unsubscribe = voiceEvents.on("voice:set-state", (state) => {
      voiceStateMachine.set(state);
    });

    return unsubscribe;
  }, []);

  return (
    <>
      <VoiceBootstrap />
      <VoiceController />
      <VoiceContainer />
    </>
  );
}