import { Link } from 'react-router-dom'
import { company, footerNav, socials, telHref, externalLinks } from '../data/site'
import logoWhite from '../assets/img/logo-white.png'
import Icon from './Icon'
import Button from './Button'
import AlertSignup from './AlertSignup'
import { t, tx } from '../i18n'
import { openPreferences } from '../lib/consent'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer on-dark">
      <div className="container">
        <div className="footer-cta">
          <div>
            <span className="eyebrow">{t('footer.eyebrow')}</span>
            <h2>
              {t('footer.title.1')}
              <br />
              {t('footer.title.2')}
            </h2>
          </div>
          <div className="btn-row">
            <Button to="/contact">{t('footer.contact')}</Button>
            <Button href={externalLinks.sig} variant="ghost" icon="ArrowUpRight">
              {t('footer.sig')}
            </Button>
          </div>
        </div>

        <div className="footer-alerts">
          <div className="footer-alerts__text">
            <Icon name="BellRinging" size={32} weight="light" />
            <div>
              <h2>{t('alerts.footer.title')}</h2>
              <p>{t('alerts.footer.text')}</p>
            </div>
          </div>
          <AlertSignup compact />
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" aria-label={t('nav.brand')}>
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
              <li>
                <a href="/rss/actualites.xml" aria-label={t('rss.news')}>
                  <Icon name="Rss" size={18} weight="bold" />
                </a>
              </li>
            </ul>
          </div>

          {footerNav.map((col) => (
            <div key={tx(col.title)} className="footer-col">
              <h3>{tx(col.title)}</h3>
              <ul>
                {col.links.map((l) => (
                  <li key={l.to || l.href}>
                    {l.href ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer">
                        {tx(l.label)}
                      </a>
                    ) : (
                      <Link to={l.to}>{tx(l.label)}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer-col footer-contact">
            <h3>{t('footer.hq')}</h3>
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
            <p>{t('footer.rights', { year })}</p>
            <ul>
              <li>
                <Link to="/mentions-legales">{t('legal.mentions')}</Link>
              </li>
              <li>
                <Link to="/confidentialite">{t('legal.privacy')}</Link>
              </li>
              <li>
                <button type="button" className="footer-legal__btn" onClick={openPreferences}>
                  {t('cookies.manage')}
                </button>
              </li>
              <li>
                <Link to="/plan-du-site">{t('legal.sitemap')}</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
