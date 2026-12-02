import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Parallax from './Parallax'
import SplitWords from './SplitWords'
import Icon from './Icon'
import usePageMeta from '../lib/usePageMeta'
import { gsap, useMotion, EASE } from '../lib/gsap'
import { t, lang } from '../i18n'

/**
 * En-tête des pages internes : photo pleine largeur voilée de bleu nuit,
 * fil d'Ariane, titre entrant mot par mot, chapeau.
 * `translated` : le contenu de la page existe dans la langue affichée
 * (sinon, la version anglaise signale que le contenu reste en français).
 */
export default function PageHeader({ title, eyebrow, lead, image, crumbs = [], translated = false }) {
  usePageMeta(title, lead)
  const ref = useRef(null)

  useMotion(() => {
    const el = ref.current
    gsap
      .timeline({ defaults: { ease: EASE } })
      .fromTo(el.querySelectorAll('.split-word > span'), { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.05 })
      .fromTo(
        el.querySelectorAll('.page-hero__fade'),
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 },
        '-=0.8',
      )
  }, [title])

  return (
    <header className="page-hero on-dark" ref={ref}>
      {image && <Parallax image={image} className="page-hero__media" priority />}
      <div className="page-hero__shade" />
      <div className="container page-hero__inner">
        <nav aria-label={t('a11y.breadcrumb')} className="crumbs page-hero__fade">
          <ol>
            <li>
              <Link to="/">{t('nav.home')}</Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label}>{c.to ? <Link to={c.to}>{c.label}</Link> : <span>{c.label}</span>}</li>
            ))}
            <li aria-current="page">{title}</li>
          </ol>
        </nav>
        {eyebrow && <span className="eyebrow page-hero__fade">{eyebrow}</span>}
        <h1>
          <SplitWords text={title} />
        </h1>
        {lead && (
          <p className="page-hero__lead page-hero__fade" lang={lang === 'en' && !translated ? 'fr' : undefined}>
            {lead}
          </p>
        )}
        {lang === 'en' && !translated && (
          <p className="lang-notice page-hero__fade">
            <Icon name="Translate" size={18} /> {t('lang.notice')}
          </p>
        )}
      </div>
      <span className="page-hero__stripe" aria-hidden="true" />
    </header>
  )
}
