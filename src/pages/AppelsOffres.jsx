import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import TenderList from '../components/TenderList'
import Icon from '../components/Icon'
import Button from '../components/Button'
import { tenders, tenderCategories, coverImages, company } from '../data/site'

const norm = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

export default function AppelsOffres() {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const raw = params.get('type') || 'all'
  const cat = tenderCategories.some((c) => c.id === raw) ? raw : 'all'

  const list = useMemo(() => {
    const q = norm(query.trim())
    return tenders
      .filter((t) => cat === 'all' || t.cat === cat)
      .filter((t) => !q || norm(`${t.title} ${t.text} ${t.ref}`).includes(q))
      .sort((a, b) => (b.date || '0').localeCompare(a.date || '0'))
  }, [cat, query])

  const setCat = (id) => {
    const next = new URLSearchParams(params)
    if (id === 'all') next.delete('type')
    else next.set('type', id)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  return (
    <>
      <PageHeader
        title="Appels d’offres"
        eyebrow="Marchés publics"
        lead="Avis d’appel d’offres, manifestations d’intérêt, avis de passation et résultats publiés par l’AGEROUTE."
        image={coverImages.appels}
      />
      <section className="section">
        <div className="container ao">
          <div className="ao__main">
            <div className="toolbar toolbar--stack">
              <label className="search">
                <Icon name="MagnifyingGlass" size={20} />
                <span className="sr-only">Rechercher un avis</span>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Rechercher : autoroute, PDZTA, S75/2026…"
                />
                {query && (
                  <button type="button" onClick={() => setQuery('')} aria-label="Effacer la recherche">
                    <Icon name="X" size={16} weight="bold" />
                  </button>
                )}
              </label>
              <div className="tabs" role="group" aria-label="Type d’avis">
                {tenderCategories.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`tabs__btn${cat === c.id ? ' is-active' : ''}`}
                    aria-pressed={cat === c.id}
                    onClick={() => setCat(c.id)}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
            <p className="results-count" aria-live="polite">
              {list.length} avis {list.length > 1 ? 'trouvés' : 'trouvé'}
            </p>
            {list.length ? (
              <TenderList items={list} />
            ) : (
              <div className="empty">
                <Icon name="MagnifyingGlass" size={48} weight="light" />
                <h2>Aucun avis ne correspond à « {query} »</h2>
                <p>Vérifiez l’orthographe, essayez une référence (par exemple T 19/2024) ou élargissez le type d’avis.</p>
                <Button
                  onClick={() => {
                    setQuery('')
                    setCat('all')
                  }}
                  variant="dark"
                >
                  Afficher tous les avis
                </Button>
              </div>
            )}
          </div>
          <aside className="ao__aside">
            <Reveal className="aside-card aside-card--orange">
              <Icon name="Gavel" size={36} weight="light" />
              <h2>Des procédures transparentes</h2>
              <p>
                L’AGEROUTE est l’interlocuteur unique des entreprises et des maîtres d’œuvre. Ouvertures de plis
                publiques, publication des résultats et paiements rapides font partie de nos engagements.
              </p>
            </Reveal>
            <Reveal className="aside-card" delay={0.1}>
              <h2>Une question sur un avis ?</h2>
              <p>Écrivez à la Direction des Marchés et Contrats via notre formulaire, ou par e‑mail.</p>
              <div className="aside-card__links">
                <Button to="/contact?objet=marches" size="sm">
                  Nous écrire
                </Button>
                <a href={`mailto:${company.email}`} className="link-arrow">
                  {company.email}
                </a>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  )
}
