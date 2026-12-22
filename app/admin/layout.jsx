import Sidebar from '@/components/layout/SideBar'
import Header from '@/components/layout/Header'
import styles from './layout.module.scss'

export const metadata = {
  title: 'The Archivist — Admin',
}

export default function AdminLayout({ children }) {
  return (
    <div className={styles.wrapper}>
      <Sidebar />
      <div className={styles.main}>
        <Header />
        <main className={styles.content}>
          {children}
        </main>
      </div>
    </div>
  )
}
