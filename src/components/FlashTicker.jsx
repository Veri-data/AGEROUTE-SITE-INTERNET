import { Link } from 'react-router-dom'
import { news, formatDate } from '../data/site'
import Icon from './Icon'

const items = [...news].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6)

/**
 * Bandeau « Flash info » pleine largeur : les dernières informations défilent
 * en continu (pause au survol et au focus). La liste est dupliquée pour une
 * boucle sans coupure ; la copie est masquée aux lecteurs d'écran.
 */
export default function FlashTicker() {
  const row = (hidden) => (
    <ul className="ticker__row" aria-hidden={hidden || undefined}>
      {items.map((n) => (
        <li key={n.slug}>
          <Link to={`/actualites/${n.slug}`} tabIndex={hidden ? -1 : undefined}>
            <time dateTime={n.date}>{formatDate(n.date, { day: 'numeric', month: 'short' }).replace('.', '')}</time>
            <span className="ticker__tag">{n.tag}</span>
            <span className="ticker__title">{n.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  )

  return (
    <section className="ticker" aria-label="Flash info">
      <p className="ticker__label">
        <span className="ticker__pulse" aria-hidden="true" />
        Flash info
      </p>
      <div className="ticker__viewport">
        <div className="ticker__track">
          {row(false)}
          {row(true)}
        </div>
      </div>
      <Link to="/actualites" className="ticker__all">
        <span className="sr-only">Toutes les actualités</span>
        <Icon name="ArrowRight" size={20} weight="bold" />
      </Link>
    </section>
  )
}
