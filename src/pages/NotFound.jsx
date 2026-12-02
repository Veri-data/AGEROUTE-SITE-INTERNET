import { Link } from 'react-router-dom'
import Button from '../components/Button'
import Icon from '../components/Icon'
import usePageMeta from '../lib/usePageMeta'
import { openSearch } from '../lib/search'
import { t } from '../i18n'

const shortcuts = [
  { to: '/projets', icon: 'Crane', label: 'nf.projects' },
  { to: '/appels-d-offres', icon: 'Gavel', label: 'page.ao.title' },
  { to: '/actualites', icon: 'Newspaper', label: 'page.actualites.title' },
  { to: '/contact', icon: 'EnvelopeSimple', label: 'nav.contact' },
]

export default function NotFound() {
  usePageMeta(t('nf.meta'))
  return (
    <section className="notfound on-dark">
      <div className="notfound__road" aria-hidden="true">
        <span />
      </div>
      <div className="container notfound__inner">
        <p className="notfound__code" aria-hidden="true">
          4<span>0</span>4
        </p>
        <span className="eyebrow">{t('nf.eyebrow')}</span>
        <h1>{t('nf.title')}</h1>
        <p className="notfound__text">{t('nf.text')}</p>
        <div className="btn-row">
          <Button to="/" icon="ArrowLeft">
            {t('nav.backHome')}
          </Button>
          <Button onClick={openSearch} variant="ghost" icon="MagnifyingGlass" type="button">
            {t('search.open')}
          </Button>
        </div>
        <ul className="notfound__links">
          {shortcuts.map((s) => (
            <li key={s.to}>
              <Link to={s.to}>
                <Icon name={s.icon} size={20} /> {t(s.label)}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
