'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Users,
  BookOpen,
  MessageSquare,
  Settings,
  LogOut,
  Plus
} from 'lucide-react'
import styles from './Sidebar.module.scss'

const navItems = [
  { href: '/admin/adminpanel', label: 'Admin Panel',    icon: LayoutDashboard },
  { href: '/admin/users',     label: 'Users',           icon: Users           },
  { href: '/admin/books',     label: 'Books & Quotes',  icon: BookOpen        },
  { href: '/admin/messages',  label: 'Messages',        icon: MessageSquare   },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className={styles.sidebar}>
      {/* Logo */}
      <div className={styles.logo}>
        <span className={styles.logoTitle}>The Archivist</span>
        <span className={styles.logoSub}>System Administrator</span>
      </div>

      {/* Nav */}
      <nav className={styles.nav}>
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={`${styles.navItem} ${isActive ? styles.active : ''}`}
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Bottom */}
      <div className={styles.bottom}>
        <button className={styles.addBtn}>
          <Plus size={16} />
          Add New Entry
        </button>

        <div className={styles.bottomLinks}>
          <Link href="/admin/settings" className={styles.bottomLink}>
            <Settings size={16} />
            <span>Settings</span>
          </Link>
          <button className={`${styles.bottomLink} ${styles.logout}`}>
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </aside>
  )
}