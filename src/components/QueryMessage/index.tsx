import styles from './QueryMessage.module.css'

type Props = {
  text: string
}

export function QueryMessage({ text }: Props) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.bubble}>{text}</div>
    </div>
  )
}
