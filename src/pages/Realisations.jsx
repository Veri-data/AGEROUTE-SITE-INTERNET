import { useSearchParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import ProjectExplorer from '../components/ProjectExplorer'
import Icon from '../components/Icon'
import { projects, projectFamilies, coverImages } from '../data/site'
import { t, tx } from '../i18n'

const delivered = projects.filter((p) => p.done)

/**
 * Réalisations (cahier des charges §4) : ouvrages livrés, classés en
 * Routes, Ouvrages (ponts, échangeurs) et Voirie, avec filtrage avancé.
 */
export default function Realisations() {
  const [params, setParams] = useSearchParams()
  const family = projectFamilies.find((f) => f.id === params.get('famille'))
  const base = family ? delivered.filter((p) => family.types.includes(p.cat)) : delivered

  const setFamily = (id) => {
    const next = new URLSearchParams()
    if (id) next.set('famille', id)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const tabs = [{ id: '', label: t('page.realisations.all'), icon: 'CheckCircle', n: delivered.length }].concat(
    projectFamilies.map((f) => ({ id: f.id, label: tx(f.label), icon: f.icon, n: delivered.filter((p) => f.types.includes(p.cat)).length })),
  )

  return (
    <>
      <PageHeader
        title={family ? `${t('page.realisations.title')} : ${tx(family.label)}` : t('page.realisations.title')}
        eyebrow={t('page.realisations.eyebrow')}
        lead="Routes, ouvrages d’art et voiries mis en service sous la maîtrise d’ouvrage déléguée de l’AGEROUTE."
        image={coverImages.realisations}
        crumbs={family ? [{ label: t('page.realisations.title'), to: '/realisations' }] : []}
      />
      <section className="section">
        <div className="container">
          <div className="family-tabs" role="group" aria-label={t('page.realisations.families')}>
            {tabs.map((tab) => {
              const on = (family?.id || '') === tab.id
              return (
                <button key={tab.id || 'all'} type="button" className={`family-tab${on ? ' is-active' : ''}`} aria-pressed={on} onClick={() => setFamily(tab.id)}>
                  <Icon name={tab.icon} size={28} weight="light" />
                  <span>
                    <strong>{tab.label}</strong>
                    <span>{t('page.realisations.count', { n: tab.n })}</span>
                  </span>
                </button>
              )
            })}
          </div>
          <ProjectExplorer
            key={family?.id || 'all'}
            base={base}
            types={family ? family.types : ['routes', 'ponts', 'echangeurs', 'voirie']}
            idPrefix="rf"
            headingLevel="h2"
          />
        </div>
      </section>
    </>
  )
}
