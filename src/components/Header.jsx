import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { company, nav, socials, telHref } from '../data/site'
import logo from '../assets/img/logo.png'
import logoWhite from '../assets/img/logo-white.png'
import Icon from './Icon'
import Button from './Button'

function SubLink({ item, onNavigate }) {
  const body = (
    <>
      <span className="subnav__icon">
        <Icon name={item.icon || 'ArrowRight'} size={20} />
      </span>
      <span>
        <span className="subnav__label">
          {item.label}
          {item.href && <Icon name="ArrowUpRight" size={14} weight="bold" />}
        </span>
        {item.desc && <span className="subnav__desc">{item.desc}</span>}
      </span>
    </>
  )
  if (item.href) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" onClick={onNavigate}>
        {body}
      </a>
    )
  }
  return (
    <NavLink to={item.to} end onClick={onNavigate}>
      {body}
    </NavLink>
  )
}

/**
 * Menu mobile plein écran, rendu hors du header : un ancêtre transformé
 * casserait le positionnement `fixed`.
 */
function MobileNav({ open, onClose }) {
  let n = 0
  const step = (i) => ({ transitionDelay: open ? `${Math.min(i * 60, 400)}ms` : '0ms' })
  return (
    <div
      id="menu-mobile"
      className={`mobile-nav on-dark${open ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      aria-hidden={!open}
    >
      <nav aria-label="Navigation mobile" className="mobile-nav__body">
        <ul className="mobile-nav__list">
          <li className="mobile-nav__item" style={step(n++)}>
            <NavLink to="/" end className="mobile-nav__link" onClick={onClose}>
              Accueil
            </NavLink>
          </li>
          {nav.map((item) =>
            item.children ? (
              <li key={item.label} className="mobile-nav__item mobile-nav__group" style={step(n++)}>
                <span className="mobile-nav__group-label">{item.label}</span>
                <ul>
                  {item.children.map((child) => (
                    <li key={child.label}>
                      {child.href ? (
                        <a href={child.href} target="_blank" rel="noopener noreferrer">
                          {child.label} <Icon name="ArrowUpRight" size={16} />
                        </a>
                      ) : (
                        <NavLink to={child.to} end onClick={onClose}>
                          {child.label}
                        </NavLink>
                      )}
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={item.to} className="mobile-nav__item" style={step(n++)}>
                <NavLink to={item.to} className="mobile-nav__link" onClick={onClose}>
                  {item.label}
                </NavLink>
              </li>
            ),
          )}
        </ul>
        <div className="mobile-nav__foot mobile-nav__item" style={step(n++)}>
          <Button to="/projets" onClick={onClose}>
            Découvrir nos projets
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
      <a href="#contenu" className="skip-link">
        Aller au contenu
      </a>

      <header className={`site-header${solid ? ' is-solid' : ''}${mobileOpen ? ' is-menu' : ''}`}>
        <div className="utility on-dark">
          <div className="container utility__inner">
            <p className="utility__motto">{company.motto}</p>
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
            </ul>
          </div>
        </div>

        <div className="masthead">
          <div className="masthead__inner">
            <Link to="/" className="brand" aria-label="AGEROUTE, retour à l’accueil">
              <img src={logo} alt="AGEROUTE, Agence de Gestion des Routes" width="445" height="81" className="brand__dark" />
              <img src={logoWhite} alt="" width="445" height="81" className="brand__light" aria-hidden="true" />
            </Link>

            <nav className="mainnav" aria-label="Navigation principale" ref={navRef}>
              <ul className="mainnav__list">
                {nav.map((item) =>
                  item.children ? (
                    <li
                      key={item.label}
                      className={`mainnav__item has-sub${openMenu === item.label ? ' is-open' : ''}`}
                      onMouseEnter={() => setOpenMenu(item.label)}
                      onMouseLeave={() => setOpenMenu(null)}
                    >
                      <button
                        type="button"
                        className={`mainnav__link${isGroupActive(item) ? ' is-active' : ''}`}
                        aria-expanded={openMenu === item.label}
                        aria-controls={`sub-${item.id}`}
                        onClick={() => setOpenMenu((m) => (m === item.label ? null : item.label))}
                      >
                        {item.label}
                        <Icon name="CaretDown" size={14} weight="bold" className="mainnav__caret" />
                      </button>
                      <div className="subnav" id={`sub-${item.id}`}>
                        <ul>
                          {item.children.map((child) => (
                            <li key={child.label}>
                              <SubLink item={child} onNavigate={() => setOpenMenu(null)} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  ) : (
                    <li key={item.to} className="mainnav__item">
                      <NavLink
                        to={item.to}
                        className={({ isActive }) => `mainnav__link${isActive ? ' is-active' : ''}`}
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ),
                )}
              </ul>
            </nav>

            <Button to="/projets" size="sm" className="masthead__cta">
              Découvrir nos projets
            </Button>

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
              <span className="sr-only">{mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}</span>
            </button>
          </div>
        </div>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
