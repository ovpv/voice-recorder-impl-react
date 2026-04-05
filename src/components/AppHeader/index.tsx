import styles from './AppHeader.module.css'

export function AppHeader() {
  return (
    <header className={styles.header}>
      <span className={styles.title}>Chat Q&amp;A</span>
    </header>
  )
}
