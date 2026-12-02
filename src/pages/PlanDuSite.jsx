import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { nav, coverImages } from '../data/site'
import { t, tx } from '../i18n'

const extra = [
  { label: 'search.title', to: '/recherche' },
  { label: 'page.alertes.title', to: '/alertes' },
  { label: 'page.mediatheque.title', to: '/mediatheque' },
  { label: 'legal.mentions', to: '/mentions-legales' },
  { label: 'legal.privacy', to: '/confidentialite' },
  { label: 'cookies.manage', to: '/cookies' },
]

export default function PlanDuSite() {
  return (
    <>
      <PageHeader title={t('legal.sitemap')} eyebrow={t('page.plan.eyebrow')} image={coverImages.reseau} translated />
      <section className="section">
        <div className="container sitemap">
          <div>
            <h2>{t('nav.home')}</h2>
            <ul>
              <li>
                <Link to="/">{t('page.plan.home')}</Link>
              </li>
            </ul>
          </div>
          {nav.map((item) => (
            <div key={item.id}>
              <h2>{tx(item.label)}</h2>
              <ul>
                {(item.children || [item]).map((c) =>
                  c.href ? (
                    <li key={c.href}>
                      <a href={c.href} target="_blank" rel="noopener noreferrer">
                        {tx(c.label)}
                      </a>
                    </li>
                  ) : (
                    <li key={c.to}>
                      <Link to={c.to}>{tx(c.label)}</Link>
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
          <div>
            <h2>{t('page.plan.info')}</h2>
            <ul>
              {extra.map((e) => (
                <li key={e.to}>
                  <Link to={e.to}>{t(e.label)}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
