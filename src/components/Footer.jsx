import { Link } from 'react-router-dom'
import { company, footerNav, socials, telHref, externalLinks } from '../data/site'
import logoWhite from '../assets/img/logo-white.png'
import Icon from './Icon'
import Button from './Button'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer on-dark">
      <div className="container">
        <div className="footer-cta">
          <div>
            <span className="eyebrow">Une question, un projet ?</span>
            <h2>
              Parlons de la route
              <br />
              qui fera avancer votre territoire.
            </h2>
          </div>
          <div className="btn-row">
            <Button to="/contact">Contacter l’AGEROUTE</Button>
            <Button href={externalLinks.sig} variant="ghost" icon="ArrowUpRight">
              Ouvrir le SIG AGEROUTE
            </Button>
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" aria-label="AGEROUTE, retour à l’accueil">
              <img src={logoWhite} alt="AGEROUTE, Agence de Gestion des Routes" width="260" height="47" loading="lazy" />
            </Link>
            <p>{company.pitch}</p>
            <ul className="footer-social">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                    <Icon name={s.icon} size={18} weight="fill" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {footerNav.map((col) => (
            <div key={col.title} className="footer-col">
              <h3>{col.title}</h3>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.href ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer">
                        {l.label}
                      </a>
                    ) : (
                      <Link to={l.to}>{l.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer-col footer-contact">
            <h3>Siège</h3>
            <ul>
              <li>
                <Icon name="MapPin" size={18} />
                <span>
                  {company.address.street}
                  <br />
                  {company.address.city}
                  <br />
                  {company.address.po}
                </span>
              </li>
              {company.phones.map((p) => (
                <li key={p}>
                  <Icon name="Phone" size={18} />
                  <a href={telHref(p)}>{p}</a>
                </li>
              ))}
              <li>
                <Icon name="EnvelopeSimple" size={18} />
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-legal">
          <p className="footer-legal__status">{company.legal}</p>
          <div className="footer-legal__row">
            <p>© {year} AGEROUTE. Tous droits réservés.</p>
            <ul>
              <li>
                <Link to="/mentions-legales">Mentions légales</Link>
              </li>
              <li>
                <Link to="/confidentialite">Confidentialité</Link>
              </li>
              <li>
                <Link to="/plan-du-site">Plan du site</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
