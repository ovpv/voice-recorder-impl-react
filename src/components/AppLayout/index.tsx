import type { ReactNode } from 'react'
import { AppHeader } from '../AppHeader'
import { AppFooter } from '../AppFooter'
import styles from './AppLayout.module.css'

type Props = {
  children: ReactNode
}

export function AppLayout({ children }: Props) {
  return (
    <div className={styles.layout}>
      <AppHeader />
      <main className={styles.main}>{children}</main>
      <AppFooter />
    </div>
  )
}
