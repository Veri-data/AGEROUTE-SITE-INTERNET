import { Link } from 'react-router-dom'
import Icon from './Icon'
import { formatDate } from '../data/site'

/**
 * Carte actualité : date en pastille (motif Promina "Recent articles").
 */
export default function NewsCard({ item, headingLevel: H = 'h3', variant }) {
  const d = new Date(item.date)
  return (
    <article className={`ncard${variant ? ` ncard--${variant}` : ''}`}>
      <Link to={`/actualites/${item.slug}`} className="ncard__link">
        <div className="ncard__media">
          <img src={item.image} alt="" loading="lazy" decoding="async" />
          <time className="ncard__date" dateTime={item.date}>
            <strong>{d.getDate()}</strong>
            <span>{formatDate(item.date, { month: 'short' }).replace('.', '')}</span>
          </time>
        </div>
        <div className="ncard__body">
          <p className="ncard__tag">{item.tag}</p>
          <H className="ncard__title">{item.title}</H>
          <p className="ncard__excerpt">{item.excerpt}</p>
          <span className="ncard__more">
            Lire l’article <Icon name="ArrowRight" size={16} weight="bold" />
          </span>
        </div>
      </Link>
    </article>
  )
}
