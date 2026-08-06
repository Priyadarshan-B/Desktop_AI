import { useCallback, useEffect, useRef, useState } from "react";

import { AudioCapture } from "./audioCapture";
import { VoiceAnalyzer } from "./voiceAnalyzer";
import { Waveform } from "./waveform";

export function useVoice() {
  const captureRef = useRef(null);
  const analyzerRef = useRef(null);
  const waveformRef = useRef(new Waveform(96));

  const [isListening, setIsListening] = useState(false);
  const [average, setAverage] = useState(0);
  const [peak, setPeak] = useState(0);
  const [bars, setBars] = useState(waveformRef.current.getSmoothBars(48));

  useEffect(() => {
    const analyzer = new VoiceAnalyzer();
    analyzerRef.current = analyzer;

    captureRef.current = new AudioCapture({
      onStart: async () => {
        setIsListening(true);

        const stream = captureRef.current.getStream();

        if (stream) {
          await analyzer.connect(stream);

          analyzer.onUpdate(({ average, peak }) => {
            setAverage(average);
            setPeak(peak);

            waveformRef.current.push(peak);

            setBars(waveformRef.current.getSmoothBars(48));
          });
        }
      },

      onStop: () => {
        setIsListening(false);
        setAverage(0);
        setPeak(0);

        waveformRef.current.clear();
        setBars(waveformRef.current.getSmoothBars(48));

        analyzer.disconnect();
      },

      onError: (err) => {
        console.error("Voice Capture Error:", err);
      },
    });

    return () => {
      captureRef.current?.stop();
      analyzer.disconnect();
    };
  }, []);

  const startListening = useCallback(async () => {
    if (!captureRef.current) return;

    await captureRef.current.start();
  }, []);

  const stopListening = useCallback(() => {
    captureRef.current?.stop();
  }, []);

  const toggleListening = useCallback(async () => {
    if (!captureRef.current) return;

    if (captureRef.current.isRecording()) {
      captureRef.current.stop();
    } else {
      await captureRef.current.start();
    }
  }, []);

  return {
    isListening,
    average,
    peak,
    bars,
    startListening,
    stopListening,
    toggleListening,
    stream: captureRef.current?.getStream() || null,
  };
}
