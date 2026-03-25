import { useParams } from 'react-router-dom'
import { useUser } from '../hooks/useUsers'
import styles from './UserDetail.module.css'

function getInitials(name) {
  return name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase()
}

function InfoCard({ icon, label, children }) {
  return (
    <div className={styles.infoCard}>
      <div className={styles.infoIcon}>{icon}</div>
      <div>
        <div className={styles.infoLabel}>{label}</div>
        <div className={styles.infoValue}>{children}</div>
      </div>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div className={styles.section}>
      <h3 className={styles.sectionTitle}>{title}</h3>
      <div className={styles.sectionBody}>{children}</div>
    </div>
  )
}

export default function UserDetail() {
  const { id } = useParams()
  const { user, loading, error } = useUser(id)

  if (loading) return (
    <div className={styles.loadingPage}>
      <div className={styles.spinner} />
      <span>Loading user…</span>
    </div>
  )

  if (error) return (
    <div className={styles.errorPage}>
      <span className={styles.errorIcon}>⚠</span>
      <p>Failed to load user: {error}</p>
    </div>
  )

  if (!user) return null

  return (
    <div className={styles.page}>
      {/* Hero */}
      <div className={styles.hero}>
        <div className={styles.heroGlow} />
        <div className={styles.avatarWrap}>
          <div className={styles.avatar}>{getInitials(user.name)}</div>
          <div className={styles.avatarRing} />
        </div>
        <div className={styles.heroInfo}>
          <div className={styles.heroId}>USER #{String(user.id).padStart(3, '0')}</div>
          <h1 className={styles.heroName}>{user.name}</h1>
          <div className={styles.heroUsername}>@{user.username}</div>
          <a href={`mailto:${user.email}`} className={styles.heroEmail}>{user.email}</a>
        </div>
      </div>

      {/* Content Grid */}
      <div className={styles.grid}>
        {/* Contact */}
        <Section title="Contact">
          <InfoCard icon="📞" label="Phone">
            <a href={`tel:${user.phone}`} className={styles.linkValue}>{user.phone}</a>
          </InfoCard>
          <InfoCard icon="🌐" label="Website">
            <a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer" className={styles.linkValue}>
              {user.website}
            </a>
          </InfoCard>
          <InfoCard icon="✉️" label="Email">
            <a href={`mailto:${user.email}`} className={styles.linkValue}>{user.email}</a>
          </InfoCard>
        </Section>

        {/* Address */}
        <Section title="Address">
          <InfoCard icon="🏠" label="Street">
            {user.address.street}, {user.address.suite}
          </InfoCard>
          <InfoCard icon="🏙" label="City">
            {user.address.city}
          </InfoCard>
          <InfoCard icon="📮" label="Zipcode">
            {user.address.zipcode}
          </InfoCard>
          <InfoCard icon="📍" label="Coordinates">
            <span className={styles.coords}>
              {user.address.geo.lat}, {user.address.geo.lng}
            </span>
          </InfoCard>
        </Section>

        {/* Company */}
        <Section title="Company">
          <InfoCard icon="🏢" label="Name">
            <span className={styles.companyHighlight}>{user.company.name}</span>
          </InfoCard>
          <InfoCard icon="💬" label="Catchphrase">
            <span className={styles.catchphrase}>"{user.company.catchPhrase}"</span>
          </InfoCard>
          <InfoCard icon="⚙️" label="Business">
            {user.company.bs}
          </InfoCard>
        </Section>
      </div>

      {/* Map Placeholder */}
      <div className={styles.mapCard}>
        <div className={styles.mapGrid}>
          <div className={styles.mapPin}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
          </div>
          <div>
            <div className={styles.mapTitle}>{user.address.city}</div>
            <div className={styles.mapCoords}>{user.address.geo.lat}° N · {user.address.geo.lng}° E</div>
          </div>
        </div>
      </div>
    </div>
  )
}