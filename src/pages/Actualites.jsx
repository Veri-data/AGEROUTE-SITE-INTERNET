import { useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import NewsCard from '../components/NewsCard'
import Icon from '../components/Icon'
import Button from '../components/Button'
import Pagination from '../components/Pagination'
import usePagination from '../lib/usePagination'
import { news, newsCategories, videos, events, coverImages, formatDate } from '../data/site'
import { t } from '../i18n'

/** Chaque page : un article à la une suivi d'une grille de neuf. */
const PER_PAGE = 10

export default function Actualites() {
  const [params, setParams] = useSearchParams()
  const raw = params.get('filtre') || 'all'
  const cat = newsCategories.some((c) => c.id === raw) ? raw : 'all'
  const sorted = [...news].sort((a, b) => b.date.localeCompare(a.date))
  const list = sorted.filter((n) => cat === 'all' || n.cat === cat)
  const pager = usePagination(list, PER_PAGE)
  const top = useRef(null)
  const [lead, ...rest] = pager.items

  const setCat = (id) => {
    const next = new URLSearchParams(params)
    if (id === 'all') next.delete('filtre')
    else next.set('filtre', id)
    next.delete('page')
    setParams(next, { replace: true, preventScrollReset: true })
  }

  return (
    <>
      <PageHeader
        title={t('page.actualites.title')}
        eyebrow={t('nav.media')}
        lead="Chantiers, inaugurations, gouvernance et vie de l’entreprise : l’actualité de l’AGEROUTE."
        image={coverImages.actualites}
      />
      <section className="section">
        <div className="container">
          <div className="tabs" role="group" aria-label="Filtrer les actualités" ref={top}>
            {newsCategories.map((c) => (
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

          {lead && (
            <Reveal key={`lead-${cat}-${pager.page}`}>
              <Link to={`/actualites/${lead.slug}`} className="feature">
                <div className="feature__media">
                  <img src={lead.image} alt="" />
                </div>
                <div className="feature__body">
                  <p className="ncard__tag">
                    {lead.tag} · <time dateTime={lead.date}>{formatDate(lead.date)}</time>
                  </p>
                  <h2>{lead.title}</h2>
                  <p>{lead.excerpt}</p>
                  <span className="link-arrow">
                    Lire l’article <Icon name="ArrowRight" size={16} weight="bold" />
                  </span>
                </div>
              </Link>
            </Reveal>
          )}

          {rest.length > 0 && (
            <Reveal key={`${cat}-${pager.page}`} className="news-grid news-grid--spaced" stagger={0.06}>
              {rest.map((n) => (
                <NewsCard key={n.slug} item={n} headingLevel="h2" />
              ))}
            </Reveal>
          )}

          <Pagination {...pager} anchorRef={top} />

          {!lead && (
            <div className="empty">
              <Icon name="Newspaper" size={48} weight="light" />
              <h2>Pas encore d’article ici</h2>
              <p>Cette rubrique sera bientôt alimentée. En attendant, parcourez toutes nos actualités.</p>
              <Button onClick={() => setCat('all')} variant="dark">
                Toutes les actualités
              </Button>
            </div>
          )}
        </div>
      </section>

      <section className="section section--paper" id="evenements" aria-labelledby="events-title">
        <div className="container">
          <div className="row-head">
            <div>
              <span className="eyebrow">Événements</span>
              <h2 id="events-title">Les temps forts de l’Agence</h2>
            </div>
          </div>
          <Reveal as="ol" className="events" stagger={0.08}>
            {events.map((e) => (
              <li key={e.title} className="event">
                <time dateTime={e.date} className="event__date">
                  <strong>{new Date(e.date).getDate()}</strong>
                  <span>{formatDate(e.date, { month: 'short', year: 'numeric' }).replace('.', '')}</span>
                </time>
                <div>
                  <h3>{e.title}</h3>
                  <p>{e.text}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section section--navy on-dark" aria-labelledby="media-teaser-title">
        <div className="container media-teaser">
          <div>
            <span className="eyebrow">{t('nav.media')}</span>
            <h2 id="media-teaser-title">{t('page.actualites.teaser.title')}</h2>
            <p>{t('page.actualites.teaser.text', { n: videos.length })}</p>
          </div>
          <div className="btn-row">
            <Button to="/mediatheque" icon="Images">
              {t('page.mediatheque.title')}
            </Button>
            <Button to="/alertes?sujets=actualites" variant="ghost" icon="BellRinging">
              {t('alerts.submit.full')}
            </Button>
            <Button to="/archives?type=actualite" variant="ghost" icon="Archive">
              {t('nav.archives')}
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
