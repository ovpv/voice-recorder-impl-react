import { useState } from 'react'
import { useAtomValue } from 'jotai'
import { loadingAtom } from '../../store/chat'
import styles from './ChatPrompt.module.css'

type Props = {
  onSubmit: (query: string) => void
}

export function ChatPrompt({ onSubmit }: Props) {
  const [value, setValue] = useState('')
  const loading = useAtomValue(loadingAtom)

  function handleSubmit() {
    const trimmed = value.trim()
    if (!trimmed || loading) return
    onSubmit(trimmed)
    setValue('')
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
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
          disabled={loading}
        />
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
    </div>
  )
}
