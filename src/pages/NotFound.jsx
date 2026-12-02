import { Link } from 'react-router-dom'
import Button from '../components/Button'
import Icon from '../components/Icon'
import usePageMeta from '../lib/usePageMeta'

const shortcuts = [
  { to: '/projets', icon: 'Crane', label: 'Nos projets' },
  { to: '/appels-d-offres', icon: 'Gavel', label: 'Appels d’offres' },
  { to: '/actualites', icon: 'Newspaper', label: 'Actualités' },
  { to: '/contact', icon: 'EnvelopeSimple', label: 'Contact' },
]

export default function NotFound() {
  usePageMeta('Page introuvable')
  return (
    <section className="notfound on-dark">
      <div className="notfound__road" aria-hidden="true">
        <span />
      </div>
      <div className="container notfound__inner">
        <p className="notfound__code" aria-hidden="true">
          4<span>0</span>4
        </p>
        <span className="eyebrow">Route barrée</span>
        <h1>Cette page a quitté la chaussée.</h1>
        <p className="notfound__text">
          L’adresse demandée n’existe pas ou a été déplacée. Reprenez la route depuis l’accueil ou choisissez une
          destination ci‑dessous.
        </p>
        <div className="btn-row">
          <Button to="/" icon="ArrowLeft">
            Retour à l’accueil
          </Button>
        </div>
        <ul className="notfound__links">
          {shortcuts.map((s) => (
            <li key={s.to}>
              <Link to={s.to}>
                <Icon name={s.icon} size={20} /> {s.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
