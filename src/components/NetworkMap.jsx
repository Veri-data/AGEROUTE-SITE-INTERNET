import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import ConsentGate from './ConsentGate'
import Icon from './Icon'
import Button from './Button'
import { roadSections, sectionKinds, sectionStates, projects, externalLinks } from '../data/site'
import { pathLength, sectionsFromGeoJSON } from '../data/geo'
import { t, tx, locale } from '../i18n'

const RoadMap = lazy(() => import('./RoadMap'))
// Export GeoJSON de la BDR / du SIG : remplace les tracés indicatifs s'il est renseigné
const REMOTE = import.meta.env.VITE_TRONCONS_URL

const KINDS = ['all', 'autoroute', 'revetue', 'terre']
const km = (n) => new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(n)
const lengthOf = (s) => (s.length ? `${km(s.length)} km` : `≈ ${km(Math.round(pathLength(s.path)))} km`)

function SectionSheet({ s, onClose }) {
  const project = s.project && projects.find((p) => p.slug === s.project)
  const state = sectionStates[s.state]
  return (
    <article className="sheet" aria-labelledby="sheet-title">
      <div className="sheet__head">
        <span className="sheet__id">{s.id}</span>
        <button type="button" className="sheet__close" onClick={onClose}>
          <Icon name="ArrowLeft" size={16} weight="bold" /> {t('map.back')}
        </button>
      </div>
      <h3 id="sheet-title">{s.name}</h3>
      <p className="sheet__state">
        <span className="sheet__dot" style={{ background: state.color }} aria-hidden="true" />
        {tx(state.label)}
      </p>
      <dl className="sheet__facts">
        <div>
          <dt>{t('map.sheet.kind')}</dt>
          <dd>{tx(sectionKinds[s.kind].label)}</dd>
        </div>
        <div>
          <dt>{t('map.sheet.length')}</dt>
          <dd>{lengthOf(s)}</dd>
        </div>
        <div>
          <dt>{t('map.sheet.regions')}</dt>
          <dd>{s.regions.join(', ')}</dd>
        </div>
        {s.cost && (
          <div>
            <dt>{t('map.sheet.cost')}</dt>
            <dd>{s.cost}</dd>
          </div>
        )}
      </dl>
      <p className="sheet__works">{tx(s.works)}</p>
      <div className="sheet__links">
        {project && (
          <Link to={`/projets/${project.slug}`} className="link-arrow">
            {t('map.sheet.project')} : {project.title} <Icon name="ArrowRight" size={16} weight="bold" />
          </Link>
        )}
        <a href={externalLinks.sig} target="_blank" rel="noopener noreferrer" className="link-arrow">
          {t('map.sheet.sig')} <Icon name="ArrowUpRight" size={16} weight="bold" />
        </a>
      </div>
    </article>
  )
}

/**
 * Carte interactive du réseau routier avec fiche détaillée par tronçon
 * (cahier des charges §5.3). La sélection est portée par l'URL (?troncon=T04).
 */
export default function NetworkMap() {
  const [params, setParams] = useSearchParams()
  const [kind, setKind] = useState('all')
  const [showProjects, setShowProjects] = useState(true)
  const [all, setAll] = useState(roadSections)
  const selected = params.get('troncon')

  useEffect(() => {
    if (!REMOTE) return
    let alive = true
    fetch(REMOTE)
      .then((r) => r.json())
      .then((fc) => {
        const list = sectionsFromGeoJSON(fc)
        if (alive && list.length) setAll(list)
      })
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [])

  const select = (id) => {
    const next = new URLSearchParams(params)
    if (id) next.set('troncon', id)
    else next.delete('troncon')
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const sections = useMemo(() => all.filter((s) => kind === 'all' || s.kind === kind || s.id === selected), [all, kind, selected])
  const mapProjects = useMemo(() => (showProjects ? projects : []), [showProjects])
  const current = all.find((s) => s.id === selected)

  return (
    <div className="netmap">
      <div className="netmap__toolbar">
        <div className="tabs" role="group" aria-label={t('map.filter')}>
          {KINDS.map((k) => (
            <button
              key={k}
              type="button"
              className={`tabs__btn${kind === k ? ' is-active' : ''}`}
              aria-pressed={kind === k}
              onClick={() => setKind(k)}
            >
              {k === 'all' ? t('map.kind.all') : tx(sectionKinds[k].label)}
              <span className="count-pill">{k === 'all' ? all.length : all.filter((s) => s.kind === k).length}</span>
            </button>
          ))}
        </div>
        <label className="toggle">
          <input type="checkbox" checked={showProjects} onChange={(e) => setShowProjects(e.target.checked)} />
          <span className="toggle__box" aria-hidden="true" />
          {t('map.showProjects')}
        </label>
      </div>

      <div className="netmap__grid">
        <div className="netmap__map">
          <ConsentGate category="maps" className="netmap__gate">
            <Suspense fallback={<div className="netmap__canvas netmap__canvas--loading" />}>
              <RoadMap sections={sections} projects={mapProjects} selected={selected} onSelect={select} />
            </Suspense>
          </ConsentGate>
        </div>

        <aside className="netmap__panel" aria-label={t('map.panel')}>
          {current ? (
            <SectionSheet s={current} onClose={() => select(null)} />
          ) : (
            <>
              <h3 className="netmap__panel-title">{t('map.list', { n: sections.length })}</h3>
              <ul className="netmap__list">
                {sections.map((s) => (
                  <li key={s.id}>
                    <button type="button" onClick={() => select(s.id)}>
                      <span
                        className={`netmap__swatch netmap__swatch--${s.kind}`}
                        style={{ '--c': sectionStates[s.state].color }}
                        aria-hidden="true"
                      />
                      <span className="netmap__item">
                        <strong>{s.name}</strong>
                        <span>
                          {s.id} · {tx(sectionKinds[s.kind].label)} · {lengthOf(s)}
                        </span>
                      </span>
                      <Icon name="CaretRight" size={16} weight="bold" />
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
          <div className="netmap__legend">
            <p className="netmap__legend-title">{t('map.legend')}</p>
            <ul>
              {Object.entries(sectionStates).map(([id, st]) => (
                <li key={id}>
                  <span className="netmap__swatch" style={{ '--c': st.color }} aria-hidden="true" />
                  {tx(st.label)}
                </li>
              ))}
              <li>
                <span className="netmap__swatch netmap__swatch--terre" style={{ '--c': '#4f5b69' }} aria-hidden="true" />
                {tx(sectionKinds.terre.label)}
              </li>
              {showProjects && (
                <>
                  <li>
                    <span className="netmap__marker" style={{ '--c': '#ff7b04' }} aria-hidden="true" />
                    {t('map.legend.ongoing')}
                  </li>
                  <li>
                    <span className="netmap__marker" style={{ '--c': '#134980' }} aria-hidden="true" />
                    {t('map.legend.done')}
                  </li>
                </>
              )}
            </ul>
          </div>
        </aside>
      </div>
      <p className="note">
        <Icon name="Info" size={18} /> {t('map.disclaimer')}
      </p>
      <div className="btn-row">
        <Button href={externalLinks.sig} icon="ArrowUpRight">
          {t('footer.sig')}
        </Button>
      </div>
    </div>
  )
}
