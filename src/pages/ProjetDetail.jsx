import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import ProjectCard, { Progress } from '../components/ProjectCard'
import Icon from '../components/Icon'
import Button from '../components/Button'
import Lightbox from '../components/Lightbox'
import NotFound from './NotFound'
import { projects, projectTypes, projectStatuses, projectFamilies } from '../data/site'
import { t, tx } from '../i18n'

const statusLabel = Object.fromEntries(projectStatuses.map((s) => [s.id, s.label]))

export default function ProjetDetail() {
  const { slug } = useParams()
  const [open, setOpen] = useState(null)
  const p = projects.find((x) => x.slug === slug)
  if (!p) return <NotFound />

  // Navigation et suggestions restent dans la même rubrique (projets en cours ou réalisations)
  const siblings = projects.filter((x) => x.done === p.done)
  const index = siblings.indexOf(p)
  const next = siblings[(index + 1) % siblings.length]
  const family = projectFamilies.find((f) => f.types.includes(p.cat))
  const related = siblings.filter((x) => x.slug !== p.slug && family.types.includes(x.cat)).slice(0, 3)
  const parent = p.done
    ? { label: t('page.realisations.title'), to: '/realisations', more: `/realisations?famille=${family.id}` }
    : { label: t('page.projets.title'), to: '/projets', more: `/projets?type=${p.cat}` }

  return (
    <>
      <PageHeader
        title={p.title}
        eyebrow={`${tx(projectTypes[p.cat])} · ${tx(statusLabel[p.status])}`}
        lead={p.excerpt}
        image={p.cover || p.image}
        crumbs={[{ label: parent.label, to: parent.to }]}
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
                <h2>{t('project.gallery')}</h2>
                <ul className="gallery">
                  {p.photos.map((src, i) => (
                    <li key={src}>
                      <button type="button" onClick={() => setOpen(i)} aria-label={t('gallery.zoom', { i: i + 1, n: p.photos.length })}>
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
                {t('project.source')} <Icon name="ArrowUpRight" size={16} weight="bold" />
              </a>
            </p>
          </Reveal>
          <aside className="detail__aside">
            <Reveal className="factsheet">
              <h2>{t('project.sheet')}</h2>
              <dl>
                <div>
                  <dt>{t('project.status')}</dt>
                  <dd>{tx(statusLabel[p.status])}</dd>
                </div>
                <div>
                  <dt>{t('project.location')}</dt>
                  <dd>{p.location}</dd>
                </div>
                <div>
                  <dt>{t(p.regions.length > 1 ? 'project.regions' : 'project.region')}</dt>
                  <dd>{p.regions.join(', ')}</dd>
                </div>
                {p.year && (
                  <div>
                    <dt>{t('project.year')}</dt>
                    <dd>{p.year}</dd>
                  </div>
                )}
                {p.facts
                  .filter((f) => !/^statut$/i.test(f.label))
                  .map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                <div>
                  <dt>{t('project.owner')}</dt>
                  <dd>AGEROUTE</dd>
                </div>
              </dl>
              {!p.done && <Progress progress={p.progress} />}
              <div className="factsheet__actions">
                <Button to="/contact" size="sm">
                  {t('project.ask')}
                </Button>
                {p.coords && (
                  <Link to="/reseau#carte" className="link-arrow">
                    {t('project.onMap')} <Icon name="MapTrifold" size={16} weight="bold" />
                  </Link>
                )}
              </div>
            </Reveal>
            <Link to={`/projets/${next.slug}`} className="next-link">
              <span className="next-link__label">{t(p.done ? 'project.nextDone' : 'project.next')}</span>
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
              <h2 id="related-title">{t('project.related')}</h2>
              <Link to={parent.more} className="link-arrow">
                {t('project.allRelated')} <Icon name="ArrowRight" size={16} weight="bold" />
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
