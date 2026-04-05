import { useSetAtom } from 'jotai'
import { messagesAtom, loadingAtom } from '../../store/chat'
import { postChat } from '../../api/chat'
import { MessageList } from '../MessageList'
import { ChatPrompt } from '../ChatPrompt'
import styles from './MainPanel.module.css'

export function MainPanel() {
  const setMessages = useSetAtom(messagesAtom)
  const setLoading = useSetAtom(loadingAtom)

  async function handleSubmit(query: string) {
    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), type: 'query', text: query },
    ])
    setLoading(true)
    try {
      const response = await postChat(query)
      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), type: 'response', text: response },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), type: 'response', text: 'Something went wrong. Please try again.' },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.panel}>
      <MessageList />
      <ChatPrompt onSubmit={handleSubmit} />
    </div>
  )
}
