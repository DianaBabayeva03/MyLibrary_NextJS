'use client'

import { Bell, HelpCircle, Search } from 'lucide-react'
import styles from './Header.module.scss'

export default function Header() {
  return (
    <header className={styles.header}>
      {/* Search */}
      <div className={styles.search}>
        <Search size={15} className={styles.searchIcon} />
        <input
          type="text"
          placeholder="Search the archive..."
          className={styles.searchInput}
        />
      </div>

      {/* Right side */}
      <div className={styles.right}>
        <button className={styles.iconBtn} title="Bildirişlər">
          <Bell size={18} strokeWidth={1.8} />
        </button>
        <button className={styles.iconBtn} title="Kömək">
          <HelpCircle size={18} strokeWidth={1.8} />
        </button>
        <div className={styles.profile}>
          <div className={styles.avatar}>A</div>
          <span className={styles.profileLabel}>Quick Action</span>
        </div>
      </div>
    </header>
  )
}