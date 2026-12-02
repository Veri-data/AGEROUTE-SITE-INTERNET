import { Link } from 'react-router-dom'
import Icon from './Icon'
import { projectTypes, projectStatuses } from '../data/site'
import { t, tx } from '../i18n'

const statusLabel = Object.fromEntries(projectStatuses.map((s) => [s.id, s.label]))

/** Barre d'avancement : dernier taux publié par l'AGEROUTE. */
export function Progress({ progress, compact = false }) {
  if (!progress) return null
  const value = Math.round(progress.value)
  return (
    <div className={`progress${compact ? ' progress--compact' : ''}`}>
      <div className="progress__head">
        <span>{t('progress.label')}</span>
        <strong>{value} %</strong>
      </div>
      <div className="progress__bar" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={t('progress.label')}>
        <span style={{ width: `${value}%` }} />
      </div>
      {!compact && <p className="progress__note">{progress.label}</p>}
    </div>
  )
}

/**
 * Carte projet (motif Promina "Featured projects") : visuel, étiquettes,
 * titre et lien. Le visuel zoome légèrement au survol.
 */
export default function ProjectCard({ project, headingLevel: H = 'h3' }) {
  return (
    <article className="pcard">
      <Link to={`/projets/${project.slug}`} className="pcard__link">
        <div className="pcard__media">
          <img src={project.image} alt="" loading="lazy" decoding="async" />
          <span className={`pcard__status${project.done ? ' is-done' : ''} is-${project.status}`}>{tx(statusLabel[project.status])}</span>
        </div>
        <div className="pcard__body">
          <p className="pcard__meta">
            <span>{tx(projectTypes[project.cat])}</span>
            <span aria-hidden="true">·</span>
            <span>{project.location}</span>
            {project.year && (
              <>
                <span aria-hidden="true">·</span>
                <span>{project.year}</span>
              </>
            )}
          </p>
          <H className="pcard__title">{project.title}</H>
          <p className="pcard__excerpt">{project.excerpt}</p>
          {!project.done && <Progress progress={project.progress} compact />}
          <span className="pcard__more">
            {t('project.see')}
            <span className="pcard__go">
              <Icon name="ArrowRight" size={16} weight="bold" />
            </span>
          </span>
        </div>
      </Link>
    </article>
  )
}
