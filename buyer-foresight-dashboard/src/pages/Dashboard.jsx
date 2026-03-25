import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUsers } from '../hooks/useUsers'
import styles from './Dashboard.module.css'

const SORT_FIELDS = ['name', 'company']

function getInitials(name) {
  return name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase()
}

function SkeletonRow() {
  return (
    <tr className={styles.skeletonRow}>
      {[...Array(4)].map((_, i) => (
        <td key={i}><div className={styles.skeletonCell} /></td>
      ))}
    </tr>
  )
}

function SortIcon({ field, sortField, sortDir }) {
  const active = sortField === field
  return (
    <span className={`${styles.sortIcon} ${active ? styles.sortActive : ''}`}>
      {active && sortDir === 'asc' ? '↑' : active && sortDir === 'desc' ? '↓' : '⇅'}
    </span>
  )
}

export default function Dashboard() {
  const { users, loading, error } = useUsers()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [sortField, setSortField] = useState('name')
  const [sortDir, setSortDir] = useState('asc')

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDir('asc')
    }
  }

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim()
    return users
      .filter(u =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q)
      )
      .sort((a, b) => {
        const av = sortField === 'company' ? a.company.name : a.name
        const bv = sortField === 'company' ? b.company.name : b.name
        return sortDir === 'asc'
          ? av.localeCompare(bv)
          : bv.localeCompare(av)
      })
  }, [users, search, sortField, sortDir])

  return (
    <div className={styles.page}>
      {/* Page Header */}
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>User Directory</h1>
          <p className={styles.subtitle}>
            {loading ? 'Fetching records…' : `${filtered.length} of ${users.length} users`}
          </p>
        </div>
        <div className={styles.statsRow}>
          <div className={styles.stat}>
            <span className={styles.statNum}>{users.length}</span>
            <span className={styles.statLabel}>Total</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>{filtered.length}</span>
            <span className={styles.statLabel}>Shown</span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className={styles.controls}>
        <div className={styles.searchWrap}>
          <svg className={styles.searchIcon} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
          </svg>
          <input
            className={styles.searchInput}
            type="text"
            placeholder="Search by name or email…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button className={styles.clearBtn} onClick={() => setSearch('')}>✕</button>
          )}
        </div>

        <div className={styles.sortBtns}>
          <span className={styles.sortLabel}>Sort:</span>
          {SORT_FIELDS.map(f => (
            <button
              key={f}
              className={`${styles.sortBtn} ${sortField === f ? styles.sortBtnActive : ''}`}
              onClick={() => handleSort(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
              <SortIcon field={f} sortField={sortField} sortDir={sortDir} />
            </button>
          ))}
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className={styles.errorBox}>
          <span>⚠</span> Failed to load users: {error}
        </div>
      )}

      {/* Table */}
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.th}>#</th>
              <th className={`${styles.th} ${styles.thSort}`} onClick={() => handleSort('name')}>
                Name <SortIcon field="name" sortField={sortField} sortDir={sortDir} />
              </th>
              <th className={styles.th}>Email</th>
              <th className={styles.th}>Phone</th>
              <th className={`${styles.th} ${styles.thSort}`} onClick={() => handleSort('company')}>
                Company <SortIcon field="company" sortField={sortField} sortDir={sortDir} />
              </th>
              <th className={styles.th}></th>
            </tr>
          </thead>
          <tbody>
            {loading
              ? [...Array(8)].map((_, i) => <SkeletonRow key={i} />)
              : filtered.length === 0
              ? (
                <tr>
                  <td colSpan={6} className={styles.emptyCell}>
                    <div className={styles.empty}>
                      <span className={styles.emptyIcon}>⌀</span>
                      <span>No users match "{search}"</span>
                    </div>
                  </td>
                </tr>
              )
              : filtered.map((user, idx) => (
                <tr
                  key={user.id}
                  className={styles.row}
                  onClick={() => navigate(`/user/${user.id}`)}
                  style={{ animationDelay: `${idx * 40}ms` }}
                >
                  <td className={styles.td}>
                    <span className={styles.index}>{String(idx + 1).padStart(2, '0')}</span>
                  </td>
                  <td className={styles.td}>
                    <div className={styles.nameCell}>
                      <div className={styles.avatar}>
                        {getInitials(user.name)}
                      </div>
                      <div>
                        <div className={styles.name}>{user.name}</div>
                        <div className={styles.username}>@{user.username}</div>
                      </div>
                    </div>
                  </td>
                  <td className={styles.td}>
                    <a
                      href={`mailto:${user.email}`}
                      className={styles.link}
                      onClick={e => e.stopPropagation()}
                    >
                      {user.email}
                    </a>
                  </td>
                  <td className={styles.td}>
                    <span className={styles.phone}>{user.phone}</span>
                  </td>
                  <td className={styles.td}>
                    <div className={styles.companyName}>{user.company.name}</div>
                    <div className={styles.companyCatch}>{user.company.catchPhrase}</div>
                  </td>
                  <td className={styles.td}>
                    <span className={styles.arrow}>→</span>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  )
}