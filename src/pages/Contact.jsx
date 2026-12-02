import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import ConsentGate from '../components/ConsentGate'
import { company, coverImages, telHref, socials } from '../data/site'
import { submitForm, EMAIL_RE } from '../lib/forms'
import { t } from '../i18n'

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT

const subjects = [
  { id: 'info', label: 'Demande d’information' },
  { id: 'marches', label: 'Appels d’offres et marchés' },
  { id: 'reseau', label: 'Signaler un problème sur le réseau' },
  { id: 'conseils', label: 'AGEROUTE Conseils' },
  { id: 'presse', label: 'Presse et médias' },
  { id: 'recherche', label: 'Recherche et partenariats universitaires' },
]

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Indiquez votre nom et prénom.'
  if (!v.email.trim()) e.email = 'Indiquez votre adresse e‑mail.'
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Cette adresse e‑mail semble incomplète. Exemple : nom@domaine.ci'
  if (v.phone && !/^[+\d\s().]{8,}$/.test(v.phone)) e.phone = 'Le numéro ne doit contenir que des chiffres et des espaces.'
  if (v.message.trim().length < 20) e.message = 'Votre message doit compter au moins 20 caractères.'
  if (!v.consent) e.consent = 'Merci d’accepter l’utilisation de vos données pour traiter la demande.'
  return e
}

function Field({ id, label, error, required, children, hint }) {
  return (
    <div className={`field${error ? ' has-error' : ''}`}>
      <label htmlFor={id}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {children}
      {hint && !error && (
        <p className="field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className="field__error" id={`${id}-error`} role="alert">
          <Icon name="Warning" size={16} weight="fill" /> {error}
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  const [params] = useSearchParams()
  const initialSubject = subjects.some((s) => s.id === params.get('objet')) ? params.get('objet') : 'info'
  const [values, setValues] = useState({
    name: '',
    org: '',
    email: '',
    phone: '',
    subject: initialSubject,
    message: '',
    consent: false,
  })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [sent, setSent] = useState(null)

  const set = (k) => (e) => {
    const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    const next = { ...values, [k]: v }
    setValues(next)
    if (touched[k]) setErrors(validate(next))
  }
  const blur = (k) => () => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors(validate(values))
  }

  const submit = async (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    setTouched({ name: true, email: true, phone: true, message: true, consent: true })
    if (Object.keys(errs).length) {
      const first = document.getElementById(`c-${Object.keys(errs)[0]}`)
      first?.focus()
      return
    }
    const subject = subjects.find((s) => s.id === values.subject)?.label
    const res = await submitForm({
      endpoint: ENDPOINT,
      payload: { ...values, subjectLabel: subject },
      mail: {
        subject: `[Site web] ${subject}`,
        lines: [
          `Nom : ${values.name}`,
          values.org && `Organisation : ${values.org}`,
          `E-mail : ${values.email}`,
          values.phone && `Téléphone : ${values.phone}`,
          '',
          values.message,
        ],
      },
    })
    setSent(res.ok ? (res.viaMail ? 'mail' : 'sent') : 'error')
  }

  const err = (k) => (touched[k] ? errors[k] : undefined)
  const aria = (k, hint) => ({
    'aria-invalid': Boolean(err(k)),
    'aria-describedby': err(k) ? `c-${k}-error` : hint ? `c-${k}-hint` : undefined,
  })

  return (
    <>
      <PageHeader
        title={t('page.contact.title')}
        eyebrow="Contact"
        lead="Une question sur un projet, un avis d’appel d’offres ou l’état d’une route ? Nos équipes vous répondent."
        image={coverImages.contact}
      />
      <section className="section">
        <div className="container contact">
          <aside className="contact__info">
            <Reveal as="ul" className="contact-cards" stagger={0.08}>
              <li className="contact-card">
                <Icon name="MapPin" size={28} weight="light" />
                <h2>Siège</h2>
                <p>
                  {company.address.street}
                  <br />
                  {company.address.city}
                  <br />
                  {company.address.po}
                </p>
              </li>
              <li className="contact-card">
                <Icon name="Phone" size={28} weight="light" />
                <h2>Téléphone</h2>
                <p>
                  {company.phones.map((p) => (
                    <a key={p} href={telHref(p)}>
                      {p}
                      <br />
                    </a>
                  ))}
                  <span className="muted">Fax : {company.fax}</span>
                </p>
              </li>
              <li className="contact-card">
                <Icon name="EnvelopeSimple" size={28} weight="light" />
                <h2>E‑mail</h2>
                <p>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </p>
              </li>
              <li className="contact-card contact-card--social">
                <h2>Réseaux sociaux</h2>
                <ul className="footer-social">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                        <Icon name={s.icon} size={18} weight="fill" />
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            </Reveal>
          </aside>

          <Reveal className="contact__form-wrap" delay={0.1}>
            {sent === 'mail' || sent === 'sent' ? (
              <div className="success" role="status">
                <Icon name="CheckCircle" size={56} weight="fill" />
                {sent === 'sent' ? (
                  <>
                    <h2>Votre message a bien été envoyé</h2>
                    <p>Merci. Nos équipes vous répondront à l’adresse {values.email} dans les meilleurs délais.</p>
                  </>
                ) : (
                  <>
                    <h2>Votre messagerie s’est ouverte</h2>
                    <p>
                      Le message adressé à {company.email} est prêt. Il ne vous reste qu’à l’envoyer depuis votre logiciel
                      de messagerie. Si rien ne s’est ouvert, écrivez‑nous directement à cette adresse.
                    </p>
                  </>
                )}
                <button type="button" className="btn btn--outline" onClick={() => setSent(null)}>
                  <span>Écrire un autre message</span>
                </button>
              </div>
            ) : (
              <form className="form" noValidate onSubmit={submit} aria-labelledby="form-title">
                <h2 id="form-title">Écrivez‑nous</h2>
                <p className="form__intro">Les champs marqués d’un astérisque sont obligatoires.</p>
                <div className="form__grid">
                  <Field id="c-name" label="Nom et prénom" required error={err('name')}>
                    <input id="c-name" autoComplete="name" value={values.name} onChange={set('name')} onBlur={blur('name')} {...aria('name')} />
                  </Field>
                  <Field id="c-org" label="Organisation">
                    <input id="c-org" autoComplete="organization" value={values.org} onChange={set('org')} />
                  </Field>
                  <Field id="c-email" label="E‑mail" required error={err('email')}>
                    <input
                      id="c-email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={set('email')}
                      onBlur={blur('email')}
                      {...aria('email')}
                    />
                  </Field>
                  <Field id="c-phone" label="Téléphone" error={err('phone')}>
                    <input
                      id="c-phone"
                      type="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={set('phone')}
                      onBlur={blur('phone')}
                      {...aria('phone')}
                    />
                  </Field>
                  <Field id="c-subject" label="Objet" required>
                    <select id="c-subject" value={values.subject} onChange={set('subject')}>
                      {subjects.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field id="c-message" label="Message" required error={err('message')} hint="20 caractères minimum.">
                    <textarea
                      id="c-message"
                      rows={6}
                      value={values.message}
                      onChange={set('message')}
                      onBlur={blur('message')}
                      {...aria('message', true)}
                    />
                  </Field>
                </div>
                <div className={`check${err('consent') ? ' has-error' : ''}`}>
                  <input
                    id="c-consent"
                    type="checkbox"
                    checked={values.consent}
                    onChange={set('consent')}
                    onBlur={blur('consent')}
                    {...aria('consent')}
                  />
                  <label htmlFor="c-consent">
                    J’accepte que mes données soient utilisées pour traiter ma demande, conformément à la{' '}
                    <Link to="/confidentialite">politique de confidentialité</Link>.
                  </label>
                  {err('consent') && (
                    <p className="field__error" id="c-consent-error" role="alert">
                      <Icon name="Warning" size={16} weight="fill" /> {err('consent')}
                    </p>
                  )}
                </div>
                {sent === 'error' && (
                  <p className="field__error" role="alert">
                    <Icon name="Warning" size={16} weight="fill" /> L’envoi a échoué. Réessayez dans un instant ou écrivez‑nous à {company.email}.
                  </p>
                )}
                <button type="submit" className="btn btn--primary">
                  <span>Envoyer le message</span>
                  <Icon name="ArrowRight" size={18} weight="bold" />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
      <section className="map" aria-label="Plan d’accès au siège">
        <ConsentGate category="maps" className="map__gate">
          <iframe
            title="Plan d’accès au siège de l’AGEROUTE, Abidjan Plateau"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-4.0305%2C5.3150%2C-4.0075%2C5.3290&amp;layer=mapnik&amp;marker=5.3218%2C-4.0190"
            loading="lazy"
          />
        </ConsentGate>
      </section>
    </>
  )
}
