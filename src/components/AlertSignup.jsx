import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon'
import { t, lang } from '../i18n'
import { submitForm, EMAIL_RE } from '../lib/forms'

const ENDPOINT = import.meta.env.VITE_ALERTS_ENDPOINT

/** Sujets d'alerte proposés (identifiants partagés avec le service d'envoi). */
export const ALERT_TOPICS = [
  { id: 'ao-travaux', group: 'ao' },
  { id: 'ao-ami', group: 'ao' },
  { id: 'ao-passation', group: 'ao' },
  { id: 'ao-fournitures', group: 'ao' },
  { id: 'ao-resultats', group: 'ao' },
  { id: 'actualites', group: 'info' },
  { id: 'publications', group: 'info' },
]

const DEFAULT_TOPICS = ['ao-travaux', 'ao-ami', 'ao-resultats', 'actualites']

/**
 * Abonnement aux alertes (cahier des charges §5.3 : appels d'offres, actualités).
 * `compact` : version courte du pied de page (e-mail seul, sujets par défaut).
 */
export default function AlertSignup({ compact = false, initialTopics }) {
  const uid = useId()
  const [email, setEmail] = useState('')
  const [topics, setTopics] = useState(initialTopics?.length ? initialTopics : DEFAULT_TOPICS)
  const [frequency, setFrequency] = useState('immediate')
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState({})
  const [state, setState] = useState('idle')

  const toggle = (id) => setTopics((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]))

  const submit = async (e) => {
    e.preventDefault()
    const errs = {}
    if (!EMAIL_RE.test(email.trim())) errs.email = t('alerts.error.email')
    if (!topics.length) errs.topics = t('alerts.error.topics')
    if (!compact && !consent) errs.consent = t('alerts.error.consent')
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(`${uid}-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    setState('sending')
    const labels = topics.map((id) => t(`alerts.topic.${id}`))
    const res = await submitForm({
      endpoint: ENDPOINT,
      payload: { email: email.trim(), topics, frequency, lang, consent: true, source: window.location.pathname },
      mail: {
        subject: '[Site web] Abonnement aux alertes',
        lines: [`E-mail : ${email.trim()}`, `Alertes : ${labels.join(', ')}`, `Fréquence : ${t(`alerts.freq.${frequency}`)}`, `Langue : ${lang}`],
      },
    })
    setState(res.ok ? (res.viaMail ? 'mail' : 'done') : 'error')
  }

  if (state === 'done' || state === 'mail') {
    return (
      <div className={`alert-signup__done${compact ? ' is-compact' : ''}`} role="status">
        <Icon name="CheckCircle" size={compact ? 28 : 48} weight="fill" />
        <div>
          <p className="alert-signup__done-title">{t(state === 'done' ? 'alerts.done.title' : 'alerts.mail.title')}</p>
          <p>{t(state === 'done' ? 'alerts.done.text' : 'alerts.mail.text')}</p>
        </div>
      </div>
    )
  }

  const err = (k) =>
    errors[k] && (
      <p className="field__error" id={`${uid}-${k}-error`} role="alert">
        <Icon name="Warning" size={16} weight="fill" /> {errors[k]}
      </p>
    )

  if (compact) {
    return (
      <form className="alert-signup alert-signup--compact" noValidate onSubmit={submit}>
        <label htmlFor={`${uid}-email`} className="sr-only">
          {t('alerts.email')}
        </label>
        <div className="alert-signup__row">
          <input
            id={`${uid}-email`}
            type="email"
            autoComplete="email"
            placeholder={t('alerts.email.placeholder')}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${uid}-email-error` : `${uid}-legal`}
          />
          <button type="submit" className="btn btn--primary" disabled={state === 'sending'}>
            <span>{t('alerts.submit')}</span>
            <Icon name="ArrowRight" size={18} weight="bold" />
          </button>
        </div>
        {err('email')}
        {state === 'error' && <p className="field__error">{t('alerts.error.send')}</p>}
        <p className="alert-signup__legal" id={`${uid}-legal`}>
          {t('alerts.compact.legal')} <Link to="/alertes">{t('alerts.compact.more')}</Link>
        </p>
      </form>
    )
  }

  return (
    <form className="alert-signup form" noValidate onSubmit={submit} aria-labelledby={`${uid}-title`}>
      <h2 id={`${uid}-title`}>{t('alerts.form.title')}</h2>
      <p className="form__intro">{t('alerts.form.intro')}</p>

      <div className={`field${errors.email ? ' has-error' : ''}`}>
        <label htmlFor={`${uid}-email`}>
          {t('alerts.email')} <span aria-hidden="true">*</span>
        </label>
        <input
          id={`${uid}-email`}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? `${uid}-email-error` : undefined}
          required
        />
        {err('email')}
      </div>

      <fieldset className={`choice-group${errors.topics ? ' has-error' : ''}`} aria-describedby={errors.topics ? `${uid}-topics-error` : undefined}>
        <legend>{t('alerts.topics')}</legend>
        {['ao', 'info'].map((group) => (
          <div key={group} className="choice-group__block">
            <p className="choice-group__title">{t(`alerts.group.${group}`)}</p>
            <ul>
              {ALERT_TOPICS.filter((tp) => tp.group === group).map((tp, i) => (
                <li key={tp.id}>
                  <label className="choice">
                    <input
                      id={group === 'ao' && i === 0 ? `${uid}-topics` : undefined}
                      type="checkbox"
                      checked={topics.includes(tp.id)}
                      onChange={() => toggle(tp.id)}
                    />
                    <span className="choice__box" aria-hidden="true">
                      <Icon name="Check" size={14} weight="bold" />
                    </span>
                    {t(`alerts.topic.${tp.id}`)}
                  </label>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {err('topics')}
      </fieldset>

      <fieldset className="choice-group">
        <legend>{t('alerts.freq')}</legend>
        <ul className="choice-group__inline">
          {['immediate', 'weekly'].map((f) => (
            <li key={f}>
              <label className="choice choice--radio">
                <input type="radio" name={`${uid}-freq`} value={f} checked={frequency === f} onChange={() => setFrequency(f)} />
                <span className="choice__box" aria-hidden="true" />
                {t(`alerts.freq.${f}`)}
              </label>
            </li>
          ))}
        </ul>
      </fieldset>

      <div className={`check${errors.consent ? ' has-error' : ''}`}>
        <input
          id={`${uid}-consent`}
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? `${uid}-consent-error` : undefined}
        />
        <label htmlFor={`${uid}-consent`}>
          {t('alerts.consent')} <Link to="/confidentialite">{t('legal.privacy.link')}</Link>.
        </label>
        {err('consent')}
      </div>

      {state === 'error' && (
        <p className="field__error" role="alert">
          <Icon name="Warning" size={16} weight="fill" /> {t('alerts.error.send')}
        </p>
      )}
      <button type="submit" className="btn btn--primary" disabled={state === 'sending'}>
        <span>{state === 'sending' ? t('alerts.sending') : t('alerts.submit.full')}</span>
        <Icon name="BellRinging" size={18} weight="bold" />
      </button>
    </form>
  )
}
