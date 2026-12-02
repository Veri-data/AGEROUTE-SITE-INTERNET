import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { company, nav, socials, telHref } from '../data/site'
import logo from '../assets/img/logo.png'
import logoWhite from '../assets/img/logo-white.png'
import Icon from './Icon'
import Button from './Button'
import SearchDialog from './SearchDialog'
import { t, tx, lang, LANGS, hrefFor, switchLang } from '../i18n'
import { openSearch } from '../lib/search'

/** Lien actif : même chemin, et même ancre ou même filtre s'ils sont précisés. */
function isLinkActive(to, location) {
  const [path, rest = ''] = to.split(/(?=[?#])/)
  if (location.pathname !== path) return false
  if (rest.startsWith('#')) return location.hash === rest
  if (rest.startsWith('?')) return location.search === rest
  return !location.hash && !location.search
}

function SubLink({ item, onNavigate }) {
  const location = useLocation()
  const body = (
    <>
      <span className="subnav__icon">
        <Icon name={item.icon || 'ArrowRight'} size={20} />
      </span>
      <span>
        <span className="subnav__label">
          {tx(item.label)}
          {item.href && <Icon name="ArrowUpRight" size={14} weight="bold" />}
        </span>
        {item.desc && <span className="subnav__desc">{tx(item.desc)}</span>}
      </span>
    </>
  )
  if (item.href) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" onClick={onNavigate}>
        {body}
        <span className="sr-only"> ({t('a11y.newTab')})</span>
      </a>
    )
  }
  const active = isLinkActive(item.to, location)
  return (
    <Link to={item.to} onClick={onNavigate} className={active ? 'active' : undefined} aria-current={active ? 'page' : undefined}>
      {body}
    </Link>
  )
}

/** Sélecteur de langue : liens réels (indexables) vers la page équivalente. */
export function LangSwitch({ className = '' }) {
  return (
    <ul className={`lang-switch ${className}`.trim()} aria-label={t('lang.label')}>
      {Object.values(LANGS).map((l) => (
        <li key={l.code}>
          <a
            href={hrefFor(l.code)}
            hrefLang={l.code}
            lang={l.code}
            aria-current={l.code === lang ? 'true' : undefined}
            onClick={(e) => {
              e.preventDefault()
              switchLang(l.code)
            }}
          >
            <span aria-hidden="true">{l.short}</span>
            <span className="sr-only">{l.label}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

/**
 * Menu mobile plein écran, rendu hors du header : un ancêtre transformé
 * casserait le positionnement `fixed`.
 */
function MobileNav({ open, onClose }) {
  let n = 0
  const step = (i) => ({ transitionDelay: open ? `${Math.min(i * 50, 400)}ms` : '0ms' })
  return (
    <div
      id="menu-mobile"
      className={`mobile-nav on-dark${open ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={t('nav.menu')}
      aria-hidden={!open}
    >
      <nav aria-label={t('nav.mobile')} className="mobile-nav__body">
        <div className="mobile-nav__tools mobile-nav__item" style={step(n++)}>
          <button
            type="button"
            className="mobile-nav__search"
            onClick={() => {
              onClose()
              openSearch()
            }}
          >
            <Icon name="MagnifyingGlass" size={20} /> {t('search.open')}
          </button>
          <LangSwitch className="lang-switch--lg" />
        </div>
        <ul className="mobile-nav__list">
          <li className="mobile-nav__item" style={step(n++)}>
            <NavLink to="/" end className="mobile-nav__link" onClick={onClose}>
              {t('nav.home')}
            </NavLink>
          </li>
          {nav.map((item) =>
            item.children ? (
              <li key={item.id} className="mobile-nav__item mobile-nav__group" style={step(n++)}>
                <span className="mobile-nav__group-label">{tx(item.label)}</span>
                <ul>
                  {item.children.map((child) => (
                    <li key={child.to || child.href}>
                      {child.href ? (
                        <a href={child.href} target="_blank" rel="noopener noreferrer">
                          {tx(child.label)} <Icon name="ArrowUpRight" size={16} />
                        </a>
                      ) : (
                        <NavLink to={child.to} end onClick={onClose}>
                          {tx(child.label)}
                        </NavLink>
                      )}
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={item.id} className="mobile-nav__item" style={step(n++)}>
                <NavLink to={item.to} className="mobile-nav__link" onClick={onClose}>
                  {tx(item.label)}
                </NavLink>
              </li>
            ),
          )}
        </ul>
        <div className="mobile-nav__foot mobile-nav__item" style={step(n++)}>
          <Button to="/projets" onClick={onClose}>
            {t('cta.projects')}
          </Button>
          <a href={telHref(company.phones[0])}>
            <Icon name="Phone" size={18} /> {company.phones[0]}
          </a>
          <a href={`mailto:${company.email}`}>
            <Icon name="EnvelopeSimple" size={18} /> {company.email}
          </a>
        </div>
      </nav>
    </div>
  )
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState(null)
  const { pathname } = useLocation()
  const navRef = useRef(null)
  const burgerRef = useRef(null)

  useEffect(() => {
    setMobileOpen(false)
    setOpenMenu(null)
  }, [pathname])

  // Passage en barre flottante : rAF pour ne pas travailler à chaque événement
  useEffect(() => {
    let ticking = false
    const update = () => {
      setScrolled(window.scrollY > 40)
      ticking = false
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      // Raccourcis de recherche : Ctrl+K / Cmd+K partout, « / » hors champ de saisie
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable
      if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)) {
        e.preventDefault()
        setMobileOpen(false)
        openSearch()
        return
      }
      if (e.key !== 'Escape') return
      setOpenMenu(null)
      setMobileOpen((was) => {
        if (was) burgerRef.current?.focus()
        return false
      })
    }
    const onClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenMenu(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
    }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('is-locked', mobileOpen)
  }, [mobileOpen])

  const isGroupActive = (item) =>
    item.children?.some((c) => c.to && c.to !== '/' && pathname.startsWith(c.to.split(/[?#]/)[0]))

  const solid = scrolled || mobileOpen

  return (
    <>
      <header className={`site-header${solid ? ' is-solid' : ''}${mobileOpen ? ' is-menu' : ''}`}>
        <div className="utility on-dark">
          <div className="container utility__inner">
            <p className="utility__motto">{t('motto')}</p>
            <ul className="utility__contacts">
              <li>
                <a href={telHref(company.phones[0])}>
                  <Icon name="Phone" size={16} /> {company.phones[0]}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`}>
                  <Icon name="EnvelopeSimple" size={16} /> {company.email}
                </a>
              </li>
              <li className="utility__social">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                    <Icon name={s.icon} size={16} weight="fill" />
                  </a>
                ))}
              </li>
              <li className="utility__lang">
                <LangSwitch />
              </li>
            </ul>
          </div>
        </div>

        <div className="masthead">
          <div className="masthead__inner">
            <Link to="/" className="brand" aria-label={t('nav.brand')}>
              <img src={logo} alt="AGEROUTE, Agence de Gestion des Routes" width="445" height="81" className="brand__dark" />
              <img src={logoWhite} alt="" width="445" height="81" className="brand__light" aria-hidden="true" />
            </Link>

            <nav className="mainnav" aria-label={t('nav.main')} ref={navRef}>
              <ul className="mainnav__list">
                <li className="mainnav__item">
                  <NavLink to="/" end className={({ isActive }) => `mainnav__link${isActive ? ' is-active' : ''}`}>
                    {t('nav.home')}
                  </NavLink>
                </li>
                {nav.map((item) => {
                  const label = tx(item.label)
                  return item.children ? (
                    <li
                      key={item.id}
                      className={`mainnav__item has-sub${openMenu === item.id ? ' is-open' : ''}`}
                      onMouseEnter={() => setOpenMenu(item.id)}
                      onMouseLeave={() => setOpenMenu(null)}
                    >
                      <button
                        type="button"
                        className={`mainnav__link${isGroupActive(item) ? ' is-active' : ''}`}
                        aria-expanded={openMenu === item.id}
                        aria-controls={`sub-${item.id}`}
                        onClick={() => setOpenMenu((m) => (m === item.id ? null : item.id))}
                      >
                        {label}
                        <Icon name="CaretDown" size={14} weight="bold" className="mainnav__caret" />
                      </button>
                      <div className={`subnav${item.children.length > 6 ? ' subnav--wide' : ''}`} id={`sub-${item.id}`}>
                        <ul>
                          {item.children.map((child) => (
                            <li key={child.to || child.href}>
                              <SubLink item={child} onNavigate={() => setOpenMenu(null)} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  ) : (
                    <li key={item.id} className="mainnav__item">
                      <NavLink to={item.to} className={({ isActive }) => `mainnav__link${isActive ? ' is-active' : ''}`}>
                        {label}
                      </NavLink>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <button type="button" className="masthead__search" onClick={openSearch} aria-keyshortcuts="Control+K /">
              <Icon name="MagnifyingGlass" size={22} weight="bold" />
              <span className="sr-only">{t('search.open')}</span>
            </button>

            <button
              ref={burgerRef}
              type="button"
              className={`burger${mobileOpen ? ' is-open' : ''}`}
              aria-expanded={mobileOpen}
              aria-controls="menu-mobile"
              onClick={() => setMobileOpen((o) => !o)}
            >
              <span className="burger__lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span className="sr-only">{mobileOpen ? t('nav.close') : t('nav.open')}</span>
            </button>
          </div>
        </div>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <SearchDialog />
    </>
  )
}
