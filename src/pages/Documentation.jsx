import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import Button from '../components/Button'
import { documents, coverImages, formatDate, qhse, externalLinks } from '../data/site'
import { normalize } from '../lib/search'
import { t } from '../i18n'

/** Fichier téléchargeable (PDF, DOCX…) ou page de consultation. */
export const docFile = (d) => d.file || (d.pdf ? d.url : null)
const extOf = (url) => (url.match(/\.(pdf|docx?|xlsx?|zip)(?:$|\?)/i)?.[1] || 'pdf').toUpperCase()

export function DocRow({ d }) {
  const file = docFile(d)
  const href = file || d.url
  return (
    <li>
      <div className="doc doc--actions">
        <span className="doc__icon">
          <Icon name={file ? 'FilePdf' : 'FileText'} size={28} weight="light" />
        </span>
        <span className="doc__body">
          <span className="tender__meta">
            <span className="tender__cat">{d.cat}</span>
            {d.date && <time dateTime={d.date}>{formatDate(d.date)}</time>}
            <span className="doc__format">{file ? `${extOf(file)}${d.size ? ` · ${d.size}` : ''}` : t('docs.webpage')}</span>
          </span>
          <a href={href} target="_blank" rel="noopener noreferrer" className="doc__title">
            {d.title}
          </a>
        </span>
        <a
          href={href}
          className={`btn btn--sm ${file ? 'btn--primary' : 'btn--outline'} doc__btn`}
          target="_blank"
          rel="noopener noreferrer"
          download={file && file.startsWith('/') ? '' : undefined}
        >
          <span>{file ? t('docs.download') : t('docs.open')}</span>
          <Icon name={file ? 'DownloadSimple' : 'ArrowUpRight'} size={16} weight="bold" />
          <span className="sr-only">
            : {d.title} ({t('a11y.newTab')})
          </span>
        </a>
      </div>
    </li>
  )
}

/**
 * Publications (cahier des charges §5.3 : téléchargement simplifié des
 * documents). Ajouter `file: '/documents/…pdf'` et `size` dans site.js pour un
 * téléchargement direct depuis le site.
 */
export default function Documentation() {
  const [params, setParams] = useSearchParams()
  const cats = [...new Set(documents.map((d) => d.cat))]
  const years = [...new Set(documents.map((d) => d.date?.slice(0, 4)).filter(Boolean))].sort((a, b) => b - a)
  const cat = cats.includes(params.get('categorie')) ? params.get('categorie') : ''
  const year = params.get('annee') || ''
  const q = params.get('q') || ''

  const set = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const list = useMemo(() => {
    const words = normalize(q).split(/\s+/).filter(Boolean)
    return documents
      .filter((d) => !cat || d.cat === cat)
      .filter((d) => !year || d.date?.startsWith(year))
      .filter((d) => words.every((w) => normalize(`${d.title} ${d.cat}`).includes(w)))
      .sort((a, b) => (b.date || '0').localeCompare(a.date || '0'))
  }, [cat, year, q])

  return (
    <>
      <PageHeader
        title={t('page.documentation.title')}
        eyebrow={t('page.documentation.eyebrow')}
        lead="Rapports environnementaux et sociaux, plans de réinstallation, règlements et politique QHSE, en accès libre."
        image={coverImages.documentation}
        crumbs={[{ label: t('page.mediatheque.title'), to: '/mediatheque' }]}
      />
      <section className="section">
        <div className="container ao">
          <div className="ao__main">
            <div className="toolbar toolbar--stack">
              <label className="search">
                <Icon name="MagnifyingGlass" size={20} />
                <span className="sr-only">{t('docs.search')}</span>
                <input type="search" value={q} onChange={(e) => set('q', e.target.value)} placeholder={t('docs.search.placeholder')} />
                {q && (
                  <button type="button" onClick={() => set('q', '')} aria-label={t('search.clear')}>
                    <Icon name="X" size={16} weight="bold" />
                  </button>
                )}
              </label>
              <div className="toolbar__row">
                <div className="tabs" role="group" aria-label={t('docs.category')}>
                  {['', ...cats].map((c) => (
                    <button key={c || 'all'} type="button" className={`tabs__btn${cat === c ? ' is-active' : ''}`} aria-pressed={cat === c} onClick={() => set('categorie', c)}>
                      {c || t('docs.all')}
                      <span className="count-pill">{c ? documents.filter((d) => d.cat === c).length : documents.length}</span>
                    </button>
                  ))}
                </div>
                <div className="filters__field filters__field--inline">
                  <label htmlFor="doc-year">{t('filters.year')}</label>
                  <span className="filters__select">
                    <select id="doc-year" value={year} onChange={(e) => set('annee', e.target.value)}>
                      <option value="">{t('filters.year.all')}</option>
                      {years.map((y) => (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      ))}
                    </select>
                    <Icon name="CaretDown" size={16} weight="bold" />
                  </span>
                </div>
              </div>
            </div>
            <p className="results-count" aria-live="polite">
              {t('docs.count', { n: list.length })}
            </p>
            {list.length ? (
              <Reveal as="ul" className="docs" stagger={0.04} key={`${cat}-${year}`}>
                {list.map((d) => (
                  <DocRow key={d.title} d={d} />
                ))}
              </Reveal>
            ) : (
              <div className="empty">
                <Icon name="FileText" size={48} weight="light" />
                <h2>{t('docs.empty')}</h2>
                <Button onClick={() => setParams({}, { replace: true })} variant="dark" icon="ArrowClockwise">
                  {t('filters.reset')}
                </Button>
              </div>
            )}
            <p className="note">
              <Icon name="Archive" size={18} /> {t('docs.archives')}{' '}
              <a href={externalLinks.legacy} target="_blank" rel="noopener noreferrer">
                ageroute.ci
              </a>
            </p>
          </div>
          <aside className="ao__aside">
            <Reveal className="aside-card aside-card--image">
              <img src={qhse.banner} alt="Audit QHSE de l’AGEROUTE" loading="lazy" />
              <h2>Politique QHSE</h2>
              <p>Nos engagements qualité, hygiène, sécurité et environnement, signés par la Direction Générale.</p>
              <Button href={externalLinks.qhsePdf} size="sm" icon="DownloadSimple">
                {t('docs.downloadPdf')}
              </Button>
            </Reveal>
            <Reveal className="aside-card" delay={0.1}>
              <Icon name="BellRinging" size={32} weight="light" />
              <h2>{t('docs.alerts.title')}</h2>
              <p>{t('docs.alerts.text')}</p>
              <Button to="/alertes?sujets=publications" size="sm" variant="dark">
                {t('alerts.submit.full')}
              </Button>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  )
}
