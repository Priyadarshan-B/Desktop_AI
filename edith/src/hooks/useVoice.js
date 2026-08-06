import { useEffect } from "react";

import { VoiceAnalyzer } from "../features/Voice/voiceAnalyzer";
import { Waveform } from "../features/Voice/waveform";
import voiceRecorder from "../services/voiceRecorder";
import useVoiceStore from "../stores/voiceStore";

const analyzer = new VoiceAnalyzer();
const waveform = new Waveform(96);

export default function useVoice() {
  const setAverage = useVoiceStore((state) => state.setAverage);
  const setPeak = useVoiceStore((state) => state.setPeak);
  const setBars = useVoiceStore((state) => state.setBars);

  useEffect(() => {
    voiceRecorder.onStart = async () => {
      const stream = voiceRecorder.stream;

      if (!stream) return;

      await analyzer.connect(stream);

      analyzer.onUpdate(({ average, peak }) => {
        setAverage(average);
        setPeak(peak);

        waveform.push(peak);

        setBars(waveform.getSmoothBars(48));
      });
    };

    voiceRecorder.onStop = () => {
      analyzer.disconnect();

      waveform.clear();

      setAverage(0);
      setPeak(0);
      setBars(waveform.getSmoothBars(48));
    };

    return () => {
      analyzer.disconnect();
    };
  }, []);

  return null;
}
