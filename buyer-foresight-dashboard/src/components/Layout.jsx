import { Outlet, Link, useLocation } from 'react-router-dom'
import styles from './Layout.module.css'

export default function Layout() {
  const location = useLocation()
  const isDetail = location.pathname.startsWith('/user/')

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoMark}>BFS</span>
          <span className={styles.logoText}>BuyerForeSight</span>
        </Link>
        <div className={styles.headerRight}>
          <span className={styles.badge}>User Directory</span>
          <div className={styles.dot} />
          <span className={styles.statusText}>API Live</span>
        </div>
      </header>

      {isDetail && (
        <div className={styles.breadcrumb}>
          <Link to="/" className={styles.back}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M19 12H5M12 5l-7 7 7 7"/>
            </svg>
            Back to Directory
          </Link>
        </div>
      )}

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <span className={styles.footerText}>
          jsonplaceholder.typicode.com · {new Date().getFullYear()}
        </span>
      </footer>
    </div>
  )
}