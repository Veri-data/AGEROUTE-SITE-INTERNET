import { useSearchParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import ProjectCard from '../components/ProjectCard'
import Icon from '../components/Icon'
import Button from '../components/Button'
import { projects, projectCategories, coverImages } from '../data/site'

const match = (p, f) => {
  if (f === 'all') return true
  if (f === 'realisations') return p.done
  return p.cat === f
}

export default function Projets() {
  const [params, setParams] = useSearchParams()
  const raw = params.get('filtre') || 'all'
  const filter = projectCategories.some((c) => c.id === raw) ? raw : 'all'
  const list = projects.filter((p) => match(p, filter)).sort((a, b) => Number(a.done) - Number(b.done))
  const inProgress = projects.filter((p) => !p.done).length

  const setFilter = (id) => {
    const next = new URLSearchParams(params)
    if (id === 'all') next.delete('filtre')
    else next.set('filtre', id)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  return (
    <>
      <PageHeader
        title="Projets et réalisations"
        eyebrow="Nos chantiers"
        lead="Ponts, échangeurs, autoroutes et voiries : des ouvrages pilotés par l’AGEROUTE, de la passation des marchés à la mise en service."
        image={coverImages.projets}
      />
      <section className="section">
        <div className="container">
          <div className="toolbar">
            <div className="tabs" role="group" aria-label="Filtrer les projets">
              {projectCategories.map((c) => {
                const n = projects.filter((p) => match(p, c.id)).length
                return (
                  <button
                    key={c.id}
                    type="button"
                    className={`tabs__btn${filter === c.id ? ' is-active' : ''}`}
                    aria-pressed={filter === c.id}
                    onClick={() => setFilter(c.id)}
                  >
                    {c.label}
                    <span className="count-pill">{n}</span>
                  </button>
                )
              })}
            </div>
            <p className="toolbar__meta" aria-live="polite">
              <Icon name="Crane" size={18} /> {inProgress} chantiers en cours ou en préparation
            </p>
          </div>

          {list.length ? (
            <Reveal key={filter} className="project-grid" stagger={0.06}>
              {list.map((p) => (
                <ProjectCard key={p.slug} project={p} headingLevel="h2" />
              ))}
            </Reveal>
          ) : (
            <div className="empty">
              <Icon name="Barricade" size={48} weight="light" />
              <h2>Aucun projet dans cette catégorie</h2>
              <p>Essayez une autre famille d’ouvrages, ou affichez l’ensemble des projets.</p>
              <Button onClick={() => setFilter('all')} variant="dark" icon="ArrowRight">
                Voir tous les projets
              </Button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
