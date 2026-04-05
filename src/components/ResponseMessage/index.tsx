import styles from './ResponseMessage.module.css'

type Props = {
  text: string
}

export function ResponseMessage({ text }: Props) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.bubble}>{text}</div>
    </div>
  )
}
