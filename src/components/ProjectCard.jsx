import { Link } from 'react-router-dom'
import Icon from './Icon'
import { projectTypes } from '../data/projects'

/**
 * Carte projet (motif Promina "Featured projects") : visuel, étiquettes,
 * titre et lien. Le visuel zoome légèrement au survol.
 */
export default function ProjectCard({ project, headingLevel: H = 'h3' }) {
  const status = project.done ? 'Livré' : 'En cours'
  return (
    <article className="pcard">
      <Link to={`/projets/${project.slug}`} className="pcard__link">
        <div className="pcard__media">
          <img src={project.image} alt="" loading="lazy" decoding="async" />
          <span className={`pcard__status${project.done ? ' is-done' : ''}`}>{status}</span>
        </div>
        <div className="pcard__body">
          <p className="pcard__meta">
            <span>{projectTypes[project.cat]}</span>
            <span aria-hidden="true">·</span>
            <span>{project.location}</span>
          </p>
          <H className="pcard__title">{project.title}</H>
          <p className="pcard__excerpt">{project.excerpt}</p>
          <span className="pcard__more">
            Voir le projet
            <span className="pcard__go">
              <Icon name="ArrowRight" size={16} weight="bold" />
            </span>
          </span>
        </div>
      </Link>
    </article>
  )
}
