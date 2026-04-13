import { useState, useRef } from "react";
import { MediaRecorder, type IMediaRecorder } from "extendable-media-recorder";
import { postTranscribe } from "../api/transcribe";

type VoiceRecorderResult = {
  isRecording: boolean;
  isTranscribing: boolean;
  error: string | null;
  start: () => Promise<void>;
  stop: () => void;
};

export function useVoiceRecorder(
  onTranscription: (text: string) => void,
): VoiceRecorderResult {
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const recorderRef = useRef<IMediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  async function start() {
    setError(null);
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      setError("Microphone access denied");
      return;
    }

    const recorder = new MediaRecorder(stream, { mimeType: "audio/wav" });
    recorderRef.current = recorder;
    chunksRef.current = [];

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };

    recorder.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop());
      const blob = new Blob(chunksRef.current, { type: "audio/wav" });
      setIsTranscribing(true);
      try {
        const text = await postTranscribe(blob);
        onTranscription(text);
      } catch {
        setError("Transcription failed");
      } finally {
        setIsTranscribing(false);
      }
    };

    recorder.start();
    setIsRecording(true);
  }

  function stop() {
    recorderRef.current?.stop();
    setIsRecording(false);
  }

  return { isRecording, isTranscribing, error, start, stop };
}
