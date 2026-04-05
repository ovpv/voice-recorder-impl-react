import { useEffect, useRef } from 'react'
import { useAtomValue } from 'jotai'
import { messagesAtom, loadingAtom } from '../../store/chat'
import { QueryMessage } from '../QueryMessage'
import { ResponseMessage } from '../ResponseMessage'
import styles from './MessageList.module.css'

export function MessageList() {
  const messages = useAtomValue(messagesAtom)
  const loading = useAtomValue(loadingAtom)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  return (
    <div className={styles.list}>
      <div className={styles.inner}>
        {messages.map((msg) =>
          msg.type === 'query' ? (
            <QueryMessage key={msg.id} text={msg.text} />
          ) : (
            <ResponseMessage key={msg.id} text={msg.text} />
          )
        )}
        {loading && (
          <div className={styles.loadingWrapper}>
            <div className={styles.loading}>
              <span /><span /><span />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  )
}
