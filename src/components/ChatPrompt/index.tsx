import { useState } from "react";
import { useAtomValue } from "jotai";
import { loadingAtom } from "../../store/chat";
import { useVoiceRecorder } from "../../hooks/useVoiceRecorder";
import styles from "./ChatPrompt.module.css";

type Props = {
  onSubmit: (query: string) => void;
};

export function ChatPrompt({ onSubmit }: Props) {
  const [value, setValue] = useState("");
  const loading = useAtomValue(loadingAtom);

  const { isRecording, isTranscribing, error, start, stop } = useVoiceRecorder(
    (text) => {
      setValue(text);
    },
  );

  function handleSubmit() {
    const trimmed = value.trim();
    if (!trimmed || loading) return;
    onSubmit(trimmed);
    setValue("");
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  }

  function handleMicClick() {
    if (isRecording) {
      stop();
    } else {
      void start();
    }
  }

  function renderMicIcon() {
    if (isTranscribing) {
      return (
        <svg
          className={styles.spinner}
          viewBox="0 0 24 24"
          fill="none"
          width="18"
          height="18"
        >
          <circle
            cx="12"
            cy="12"
            r="9"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeDasharray="42 14"
            strokeLinecap="round"
          />
        </svg>
      );
    }
    if (isRecording) {
      return (
        <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
          <rect x="4" y="4" width="12" height="12" rx="2" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M12 1a4 4 0 0 1 4 4v6a4 4 0 0 1-8 0V5a4 4 0 0 1 4-4z" />
        <path d="M19 10a1 1 0 0 0-2 0 5 5 0 0 1-10 0 1 1 0 0 0-2 0 7 7 0 0 0 6 6.92V19H9a1 1 0 0 0 0 2h6a1 1 0 0 0 0-2h-2v-2.08A7 7 0 0 0 19 10z" />
      </svg>
    );
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.inner}>
        <textarea
          className={styles.textarea}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask something…"
          rows={1}
          disabled={loading || isTranscribing}
        />
        <button
          className={`${styles.micButton}${isRecording ? ` ${styles.recording}` : ""}`}
          onClick={handleMicClick}
          disabled={loading || isTranscribing}
          aria-label={isRecording ? "Stop recording" : "Record voice"}
        >
          {renderMicIcon()}
        </button>
        <button
          className={styles.button}
          onClick={handleSubmit}
          disabled={!value.trim() || loading}
          aria-label="Send"
        >
          <svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18">
            <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
          </svg>
        </button>
      </div>
      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
}
