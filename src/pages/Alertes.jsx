import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import AlertSignup, { ALERT_TOPICS } from '../components/AlertSignup'
import Icon from '../components/Icon'
import { coverImages } from '../data/site'
import { t } from '../i18n'

const FEEDS = [
  { href: '/rss/appels-d-offres.xml', key: 'rss.tenders', icon: 'Gavel' },
  { href: '/rss/actualites.xml', key: 'rss.news', icon: 'Newspaper' },
]

function FeedLink({ feed }) {
  const [copied, setCopied] = useState(false)
  const url = typeof window !== 'undefined' ? window.location.origin + feed.href : feed.href
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.open(feed.href, '_blank', 'noopener')
    }
  }
  return (
    <li className="feed">
      <span className="feed__icon" aria-hidden="true">
        <Icon name={feed.icon} size={22} />
      </span>
      <a href={feed.href} className="feed__label" target="_blank" rel="noopener">
        {t(feed.key)}
      </a>
      <button type="button" className="feed__copy" onClick={copy}>
        <Icon name={copied ? 'Check' : 'Copy'} size={16} weight="bold" />
        <span>{copied ? t('rss.copied') : t('rss.copy')}</span>
      </button>
    </li>
  )
}

/**
 * Abonnement aux alertes (cahier des charges §5.3) : e-mail ou flux RSS.
 * `?sujets=ao` présélectionne les avis d'appels d'offres.
 */
export default function Alertes() {
  const [params] = useSearchParams()
  const preset = params.get('sujets')
  const initial =
    preset === 'ao'
      ? ALERT_TOPICS.filter((x) => x.group === 'ao').map((x) => x.id)
      : preset === 'actualites'
        ? ['actualites']
        : preset === 'publications'
          ? ['publications']
          : undefined

  return (
    <>
      <PageHeader
        title={t('page.alertes.title')}
        eyebrow={t('page.alertes.eyebrow')}
        lead={t('page.alertes.lead')}
        image={coverImages.alertes}
        translated
      />
      <section className="section">
        <div className="container contact">
          <aside className="contact__info">
            <Reveal className="aside-card aside-card--orange">
              <Icon name="BellRinging" size={36} weight="light" />
              <h2>{t('page.alertes.how.title')}</h2>
              <ol className="how">
                <li>{t('page.alertes.how.1')}</li>
                <li>{t('page.alertes.how.2')}</li>
                <li>{t('page.alertes.how.3')}</li>
              </ol>
            </Reveal>
            <Reveal className="aside-card" delay={0.1}>
              <h2>{t('rss.title')}</h2>
              <p>{t('rss.text')}</p>
              <ul className="feeds">
                {FEEDS.map((f) => (
                  <FeedLink key={f.href} feed={f} />
                ))}
              </ul>
            </Reveal>
          </aside>
          <Reveal className="contact__form-wrap" delay={0.1}>
            <AlertSignup initialTopics={initial} />
          </Reveal>
        </div>
      </section>
    </>
  )
}
