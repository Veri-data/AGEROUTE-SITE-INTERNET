import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { nav, coverImages } from '../data/site'

const extra = [
  { label: 'Mentions légales', to: '/mentions-legales' },
  { label: 'Confidentialité', to: '/confidentialite' },
]

export default function PlanDuSite() {
  return (
    <>
      <PageHeader title="Plan du site" eyebrow="Navigation" image={coverImages.reseau} />
      <section className="section">
        <div className="container sitemap">
          <div>
            <h2>Accueil</h2>
            <ul>
              <li>
                <Link to="/">Page d’accueil</Link>
              </li>
            </ul>
          </div>
          {nav.map((item) => (
            <div key={item.id}>
              <h2>{item.label}</h2>
              <ul>
                {(item.children || [item]).map((c) =>
                  c.href ? (
                    <li key={c.label}>
                      <a href={c.href} target="_blank" rel="noopener noreferrer">
                        {c.label}
                      </a>
                    </li>
                  ) : (
                    <li key={c.label}>
                      <Link to={c.to}>{c.label}</Link>
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
          <div>
            <h2>Informations</h2>
            <ul>
              {extra.map((e) => (
                <li key={e.to}>
                  <Link to={e.to}>{e.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
