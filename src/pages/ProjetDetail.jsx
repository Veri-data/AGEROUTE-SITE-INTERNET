import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import ProjectCard from '../components/ProjectCard'
import Icon from '../components/Icon'
import Button from '../components/Button'
import Lightbox from '../components/Lightbox'
import NotFound from './NotFound'
import { projects } from '../data/site'
import { projectTypes } from '../data/projects'

export default function ProjetDetail() {
  const { slug } = useParams()
  const [open, setOpen] = useState(null)
  const index = projects.findIndex((p) => p.slug === slug)
  if (index < 0) return <NotFound />
  const p = projects[index]
  const related = projects.filter((x) => x.slug !== p.slug && x.cat === p.cat).slice(0, 3)
  const next = projects[(index + 1) % projects.length]

  return (
    <>
      <PageHeader
        title={p.title}
        eyebrow={`${projectTypes[p.cat]} · ${p.done ? 'Réalisation' : 'Projet en cours'}`}
        lead={p.excerpt}
        image={p.cover || p.image}
        crumbs={[{ label: 'Projets', to: '/projets' }]}
      />
      <section className="section">
        <div className="container detail">
          <Reveal as="article" className="detail__main prose">
            {p.subtitle && <p className="detail__subtitle">{p.subtitle}</p>}
            <figure className="detail__figure">
              <img src={p.image} alt={`${p.title}, ${p.location}`} />
            </figure>
            {p.body.map((para, i) => (
              <p key={i} className={i === 0 ? 'lead' : undefined}>
                {para}
              </p>
            ))}
            {p.photos.length > 0 && (
              <>
                <h2>Galerie</h2>
                <ul className="gallery">
                  {p.photos.map((src, i) => (
                    <li key={src}>
                      <button type="button" onClick={() => setOpen(i)} aria-label={`Agrandir la photo ${i + 1} sur ${p.photos.length}`}>
                        <img src={src} alt="" loading="lazy" decoding="async" />
                        <span className="gallery__zoom" aria-hidden="true">
                          <Icon name="MagnifyingGlass" size={20} weight="bold" />
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <p className="detail__source">
              <a href={p.source} target="_blank" rel="noopener noreferrer" className="link-arrow">
                Lire la fiche d’origine sur ageroute.ci <Icon name="ArrowUpRight" size={16} weight="bold" />
              </a>
            </p>
          </Reveal>
          <aside className="detail__aside">
            <Reveal className="factsheet">
              <h2>Fiche projet</h2>
              <dl>
                <div>
                  <dt>Localisation</dt>
                  <dd>{p.location}</dd>
                </div>
                {p.year && (
                  <div>
                    <dt>Année</dt>
                    <dd>{p.year}</dd>
                  </div>
                )}
                {p.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
                <div>
                  <dt>Maître d’ouvrage délégué</dt>
                  <dd>AGEROUTE</dd>
                </div>
              </dl>
              <Button to="/contact" size="sm">
                Poser une question
              </Button>
            </Reveal>
            <Link to={`/projets/${next.slug}`} className="next-link">
              <span className="next-link__label">Projet suivant</span>
              <span className="next-link__title">{next.title}</span>
              <Icon name="ArrowRight" size={20} weight="bold" />
            </Link>
          </aside>
        </div>
      </section>
      {related.length > 0 && (
        <section className="section section--paper" aria-labelledby="related-title">
          <div className="container">
            <div className="row-head">
              <h2 id="related-title">Dans la même famille</h2>
              <Link to={`/projets?filtre=${p.cat}`} className="link-arrow">
                Tous les projets <Icon name="ArrowRight" size={16} weight="bold" />
              </Link>
            </div>
            <Reveal className="project-grid" stagger={0.08}>
              {related.map((r) => (
                <ProjectCard key={r.slug} project={r} />
              ))}
            </Reveal>
          </div>
        </section>
      )}
      <Lightbox
        items={p.photos.map((src, i) => ({ src, cap: `${p.title}, photo ${i + 1}` }))}
        index={open}
        onClose={() => setOpen(null)}
        onChange={setOpen}
      />
    </>
  )
}
