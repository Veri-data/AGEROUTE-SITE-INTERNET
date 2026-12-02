import { useMemo, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import Button from '../components/Button'
import Pagination from '../components/Pagination'
import usePagination from '../lib/usePagination'
import { news, tenders, tenderCategories, documents, events, coverImages, externalLinks, formatDate } from '../data/site'
import { normalize } from '../lib/search'
import { t } from '../i18n'

/** Est archivé tout contenu publié avant le 1er janvier de l'année en cours. */
const CURRENT_YEAR = String(new Date().getFullYear())
const TYPES = ['actualite', 'avis', 'document', 'evenement']
const ICONS = { actualite: 'Newspaper', avis: 'Gavel', document: 'FileText', evenement: 'CalendarBlank' }

const tenderCat = Object.fromEntries(tenderCategories.map((c) => [c.id, c.label]))

const items = [
  ...news.map((n) => ({ type: 'actualite', date: n.date, title: n.title, meta: n.tag, to: `/actualites/${n.slug}` })),
  ...tenders.filter((a) => a.date).map((a) => ({ type: 'avis', date: a.date, title: a.title, meta: `${tenderCat[a.cat]} · ${a.ref}`, href: a.file || a.url })),
  ...documents.filter((d) => d.date).map((d) => ({ type: 'document', date: d.date, title: d.title, meta: d.cat, href: d.file || d.url })),
  ...events.map((e) => ({ type: 'evenement', date: e.date, title: e.title, meta: t('archives.type.evenement'), to: '/actualites#evenements' })),
]
  .filter((it) => it.date.slice(0, 4) < CURRENT_YEAR)
  .sort((a, b) => b.date.localeCompare(a.date))

const years = [...new Set(items.map((it) => it.date.slice(0, 4)))]

/**
 * Archives (cahier des charges §4) : toutes les publications des années
 * précédentes, classées par année, filtrables par type, année et mot-clé.
 */
export default function Archives() {
  const [params, setParams] = useSearchParams()
  const type = TYPES.includes(params.get('type')) ? params.get('type') : ''
  const year = years.includes(params.get('annee')) ? params.get('annee') : ''
  const q = params.get('q') || ''

  const set = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    next.delete('page')
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const list = useMemo(() => {
    const words = normalize(q).split(/\s+/).filter(Boolean)
    return items
      .filter((it) => !type || it.type === type)
      .filter((it) => !year || it.date.startsWith(year))
      .filter((it) => words.every((w) => normalize(`${it.title} ${it.meta}`).includes(w)))
  }, [type, year, q])

  const pager = usePagination(list, 12)
  const top = useRef(null)
  const byYear = years.map((y) => ({ y, list: pager.items.filter((it) => it.date.startsWith(y)) })).filter((g) => g.list.length)

  return (
    <>
      <PageHeader
        title={t('page.archives.title')}
        eyebrow={t('page.archives.eyebrow')}
        lead={t('page.archives.lead', { y: CURRENT_YEAR })}
        image={coverImages.archives}
        translated
      />
      <section className="section">
        <div className="container archives">
          <aside className="archives__side">
            <form className="archives__filters" role="search" aria-label={t('filters.label')} onSubmit={(e) => e.preventDefault()}>
              <label className="search">
                <Icon name="MagnifyingGlass" size={20} />
                <span className="sr-only">{t('archives.search')}</span>
                <input type="search" value={q} onChange={(e) => set('q', e.target.value)} placeholder={t('archives.search')} />
              </label>
              <fieldset>
                <legend>{t('archives.type')}</legend>
                <ul className="archives__types">
                  {['', ...TYPES].map((ty) => (
                    <li key={ty || 'all'}>
                      <button type="button" className={type === ty ? 'is-active' : undefined} aria-pressed={type === ty} onClick={() => set('type', ty)}>
                        <Icon name={ty ? ICONS[ty] : 'Archive'} size={18} />
                        <span>{ty ? t(`archives.type.${ty}`) : t('archives.type.all')}</span>
                        <span className="count-pill">{ty ? items.filter((it) => it.type === ty).length : items.length}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </fieldset>
              <fieldset>
                <legend>{t('filters.year')}</legend>
                <ul className="archives__years">
                  {['', ...years].map((y) => (
                    <li key={y || 'all'}>
                      <button type="button" className={year === y ? 'is-active' : undefined} aria-pressed={year === y} onClick={() => set('annee', y)}>
                        {y || t('filters.year.all')}
                      </button>
                    </li>
                  ))}
                </ul>
              </fieldset>
            </form>
            <p className="note">
              <Icon name="Info" size={18} />
              <span>
                {t('archives.legacy')}{' '}
                <a href={externalLinks.legacy} target="_blank" rel="noopener noreferrer">
                  ageroute.ci
                </a>
              </span>
            </p>
          </aside>

          <div className="archives__main">
            <p className="results-count" aria-live="polite" ref={top}>
              {t('archives.count', { n: list.length })}
            </p>
            {byYear.length ? (
              <>
                {byYear.map((g) => (
                  <section key={`${g.y}-${pager.page}`} className="archive-year" aria-labelledby={`y-${g.y}`}>
                    <h2 id={`y-${g.y}`} className="archive-year__title">
                      {g.y} <span>{t('archives.count', { n: list.filter((it) => it.date.startsWith(g.y)).length })}</span>
                    </h2>
                    <Reveal as="ul" className="archive-list" stagger={0.03}>
                      {g.list.map((it) => {
                        const body = (
                          <>
                            <span className="archive-item__icon" aria-hidden="true">
                              <Icon name={ICONS[it.type]} size={20} />
                            </span>
                            <span className="archive-item__body">
                              <span className="tender__meta">
                                <span className="tender__cat">{t(`archives.type.${it.type}`)}</span>
                                <time dateTime={it.date}>{formatDate(it.date)}</time>
                                <span>{it.meta}</span>
                              </span>
                              <span className="archive-item__title">{it.title}</span>
                            </span>
                            <Icon name={it.href ? 'ArrowUpRight' : 'ArrowRight'} size={18} weight="bold" className="archive-item__go" />
                          </>
                        )
                        return (
                          <li key={`${it.type}-${it.title}`}>
                            {it.to ? (
                              <Link to={it.to} className="archive-item">
                                {body}
                              </Link>
                            ) : (
                              <a href={it.href} target="_blank" rel="noopener noreferrer" className="archive-item">
                                {body}
                                <span className="sr-only">({t('a11y.newTab')})</span>
                              </a>
                            )}
                          </li>
                        )
                      })}
                    </Reveal>
                  </section>
                ))}
                <Pagination {...pager} anchorRef={top} />
              </>
            ) : (
              <div className="empty">
                <Icon name="Archive" size={48} weight="light" />
                <h2>{t('archives.empty')}</h2>
                <Button onClick={() => setParams({}, { replace: true })} variant="dark" icon="ArrowClockwise">
                  {t('filters.reset')}
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
