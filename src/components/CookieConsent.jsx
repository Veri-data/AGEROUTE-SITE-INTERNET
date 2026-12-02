import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon'
import { t } from '../i18n'
import { useConsent, acceptAll, refuseAll, saveConsent, openPreferences, closePreferences, CATEGORIES } from '../lib/consent'

const CAT_ICONS = { media: 'YoutubeLogo', maps: 'MapTrifold' }

function Switch({ id, checked, disabled, onChange, label }) {
  return (
    <span className={`switch${checked ? ' is-on' : ''}${disabled ? ' is-disabled' : ''}`}>
      <input id={id} type="checkbox" role="switch" checked={checked} disabled={disabled} onChange={onChange} aria-label={label} />
      <span className="switch__track" aria-hidden="true">
        <span className="switch__thumb" />
      </span>
    </span>
  )
}

function Preferences() {
  const { choices } = useConsent()
  const [draft, setDraft] = useState(() => ({ ...choices }))
  const ref = useRef(null)

  useEffect(() => {
    const prev = document.activeElement
    ref.current?.querySelector('h2')?.focus()
    document.body.classList.add('is-locked')
    return () => {
      document.body.classList.remove('is-locked')
      prev?.focus?.()
    }
  }, [])

  const onKeyDown = (e) => {
    if (e.key === 'Escape') closePreferences()
    if (e.key !== 'Tab') return
    const f = ref.current.querySelectorAll('button, input:not([disabled]), a[href]')
    if (e.shiftKey && document.activeElement === f[0]) {
      e.preventDefault()
      f[f.length - 1].focus()
    } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) {
      e.preventDefault()
      f[0].focus()
    }
  }

  return (
    <div className="modal" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && closePreferences()}>
      <div className="modal__panel consent-prefs" role="dialog" aria-modal="true" aria-labelledby="consent-title" ref={ref} onKeyDown={onKeyDown}>
        <button type="button" className="modal__close" onClick={closePreferences}>
          <Icon name="X" size={20} weight="bold" />
          <span className="sr-only">{t('modal.close')}</span>
        </button>
        <span className="eyebrow">{t('cookies.eyebrow')}</span>
        <h2 id="consent-title" tabIndex={-1}>
          {t('cookies.prefs.title')}
        </h2>
        <p className="consent-prefs__intro">{t('cookies.prefs.intro')}</p>
        <ul className="consent-cats">
          <li className="consent-cat">
            <div className="consent-cat__head">
              <Icon name="ShieldCheck" size={24} />
              <label htmlFor="consent-necessary">{t('cookies.cat.necessary')}</label>
              <span className="consent-cat__always">{t('cookies.always')}</span>
              <Switch id="consent-necessary" checked disabled label={t('cookies.cat.necessary')} />
            </div>
            <p>{t('cookies.cat.necessary.text')}</p>
          </li>
          {CATEGORIES.map((c) => (
            <li key={c} className="consent-cat">
              <div className="consent-cat__head">
                <Icon name={CAT_ICONS[c]} size={24} />
                <label htmlFor={`consent-${c}`}>{t(`cookies.cat.${c}`)}</label>
                <Switch
                  id={`consent-${c}`}
                  checked={Boolean(draft[c])}
                  onChange={(e) => setDraft((d) => ({ ...d, [c]: e.target.checked }))}
                  label={t(`cookies.cat.${c}`)}
                />
              </div>
              <p>{t(`cookies.cat.${c}.text`)}</p>
            </li>
          ))}
        </ul>
        <div className="consent-prefs__actions">
          <button type="button" className="btn btn--outline btn--sm" onClick={refuseAll}>
            <span>{t('cookies.refuse')}</span>
          </button>
          <button type="button" className="btn btn--outline btn--sm" onClick={acceptAll}>
            <span>{t('cookies.accept')}</span>
          </button>
          <button type="button" className="btn btn--primary btn--sm" onClick={() => saveConsent(draft)}>
            <span>{t('cookies.save')}</span>
          </button>
        </div>
        <p className="consent-prefs__more">
          <Link to="/cookies" onClick={closePreferences}>
            {t('cookies.policy')}
          </Link>
        </p>
      </div>
    </div>
  )
}

/**
 * Bandeau de consentement : rien n'est chargé depuis un service tiers
 * (YouTube, fonds de carte) tant que l'internaute n'a pas fait son choix.
 */
export default function CookieConsent() {
  const { decided, panelOpen } = useConsent()
  return (
    <>
      {!decided && !panelOpen && (
        <div className="cookie" role="region" aria-label={t('cookies.region')}>
          <p>
            <strong>{t('cookies.banner.title')}</strong> {t('cookies.banner.text')}{' '}
            <Link to="/cookies">{t('cookies.more')}</Link>
          </p>
          <div className="cookie__actions">
            <button type="button" className="btn btn--outline btn--sm" onClick={openPreferences}>
              <span>{t('cookies.customize')}</span>
            </button>
            <button type="button" className="btn btn--dark btn--sm" onClick={refuseAll}>
              <span>{t('cookies.refuse')}</span>
            </button>
            <button type="button" className="btn btn--primary btn--sm" onClick={acceptAll}>
              <span>{t('cookies.accept')}</span>
            </button>
          </div>
        </div>
      )}
      {panelOpen && <Preferences />}
    </>
  )
}
