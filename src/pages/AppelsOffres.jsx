import { useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import TenderList from '../components/TenderList'
import Icon from '../components/Icon'
import Button from '../components/Button'
import Pagination from '../components/Pagination'
import usePagination from '../lib/usePagination'
import { tenders, tenderCategories, coverImages, company } from '../data/site'
import { normalize as norm } from '../lib/search'
import { t } from '../i18n'

export default function AppelsOffres() {
  const [params, setParams] = useSearchParams()
  const [query, setQueryState] = useState('')
  const top = useRef(null)
  const raw = params.get('type') || 'all'
  const cat = tenderCategories.some((c) => c.id === raw) ? raw : 'all'

  const list = useMemo(() => {
    const words = norm(query.trim()).split(/\s+/).filter(Boolean)
    return tenders
      .filter((a) => cat === 'all' || a.cat === cat)
      .filter((a) => words.every((w) => norm(`${a.title} ${a.text} ${a.ref}`).includes(w)))
      .sort((a, b) => (b.date || '0').localeCompare(a.date || '0'))
  }, [cat, query])
  const pager = usePagination(list, 10)

  const setCat = (id) => {
    const next = new URLSearchParams(params)
    if (id === 'all') next.delete('type')
    else next.set('type', id)
    next.delete('page')
    setParams(next, { replace: true, preventScrollReset: true })
  }
  // Une nouvelle recherche repart de la première page
  const setQuery = (value) => {
    setQueryState(value)
    if (params.has('page')) {
      const next = new URLSearchParams(params)
      next.delete('page')
      setParams(next, { replace: true, preventScrollReset: true })
    }
  }

  return (
    <>
      <PageHeader
        title={t('page.ao.title')}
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
            <p className="results-count" aria-live="polite" ref={top}>
              {list.length} avis {list.length > 1 ? 'trouvés' : 'trouvé'}
            </p>
            {list.length ? (
              <>
                <TenderList key={pager.page} items={pager.items} />
                <Pagination {...pager} anchorRef={top} />
              </>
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
            <Reveal className="aside-card aside-card--navy on-dark" delay={0.15}>
              <Icon name="BellRinging" size={32} weight="light" />
              <h2>{t('tenders.alerts.title')}</h2>
              <p>{t('tenders.alerts.text')}</p>
              <div className="aside-card__links">
                <Button to="/alertes?sujets=ao" size="sm" icon="BellRinging">
                  {t('alerts.submit.full')}
                </Button>
                <a href="/rss/appels-d-offres.xml" className="link-arrow" target="_blank" rel="noopener">
                  <Icon name="Rss" size={16} weight="bold" /> {t('rss.tenders')}
                </a>
              </div>
            </Reveal>
            <Reveal className="aside-card" delay={0.2}>
              <h2>{t('tenders.archives.title')}</h2>
              <p>{t('tenders.archives.text')}</p>
              <Button to="/archives?type=avis" size="sm" variant="outline" icon="Archive">
                {t('nav.archives')}
              </Button>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  )
}
