import Icon from './Icon'
import { formatDate, tenderCategories } from '../data/site'

const catLabel = Object.fromEntries(tenderCategories.map((c) => [c.id, c.label]))

/**
 * Liste d'avis (appels d'offres, AMI, résultats) : chaque ligne ouvre l'avis officiel.
 */
export default function TenderList({ items, compact = false }) {
  return (
    <ul className={`tenders${compact ? ' tenders--compact' : ''}`}>
      {items.map((t) => (
        <li key={t.id} className="tender">
          <a href={t.url} target="_blank" rel="noopener noreferrer" className="tender__link">
            <span className="tender__icon" aria-hidden="true">
              <Icon name={t.cat === 'resultats' ? 'CheckCircle' : t.cat === 'ami' ? 'Handshake' : 'Gavel'} size={24} />
            </span>
            <span className="tender__body">
              <span className="tender__meta">
                <span className="tender__cat">{catLabel[t.cat]}</span>
                <span className="tender__ref">{t.ref}</span>
                {t.date && <time dateTime={t.date}>{formatDate(t.date)}</time>}
              </span>
              <span className="tender__title">{t.title}</span>
              {!compact && <span className="tender__text">{t.text}</span>}
            </span>
            <span className="tender__go">
              <span className="sr-only">Consulter l’avis (nouvel onglet)</span>
              <Icon name="ArrowUpRight" size={20} weight="bold" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
