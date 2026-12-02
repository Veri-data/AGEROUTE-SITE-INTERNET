import Icon from './Icon'
import { formatDate, tenderCategories } from '../data/site'
import { t } from '../i18n'

const catLabel = Object.fromEntries(tenderCategories.map((c) => [c.id, c.label]))

/**
 * Liste d'avis (appels d'offres, AMI, résultats). Chaque ligne ouvre l'avis
 * officiel ; si un fichier est joint (`file`), elle le télécharge directement.
 */
export default function TenderList({ items, compact = false }) {
  return (
    <ul className={`tenders${compact ? ' tenders--compact' : ''}`}>
      {items.map((a) => {
        const href = a.file || a.url
        const local = a.file?.startsWith('/')
        return (
          <li key={a.id} className="tender">
            <a href={href} target="_blank" rel="noopener noreferrer" className="tender__link" download={local ? '' : undefined}>
              <span className="tender__icon" aria-hidden="true">
                <Icon name={a.cat === 'resultats' ? 'CheckCircle' : a.cat === 'ami' ? 'Handshake' : 'Gavel'} size={24} />
              </span>
              <span className="tender__body">
                <span className="tender__meta">
                  <span className="tender__cat">{catLabel[a.cat]}</span>
                  <span className="tender__ref">{a.ref}</span>
                  {a.date && <time dateTime={a.date}>{formatDate(a.date)}</time>}
                  {a.file && <span className="doc__format">PDF{a.size ? ` · ${a.size}` : ''}</span>}
                </span>
                <span className="tender__title">{a.title}</span>
                {!compact && <span className="tender__text">{a.text}</span>}
              </span>
              <span className="tender__go">
                <span className="sr-only">{a.file ? t('tenders.download') : t('tenders.open')}</span>
                <Icon name={a.file ? 'DownloadSimple' : 'ArrowUpRight'} size={20} weight="bold" />
              </span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
