import { Link, useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import NewsCard from '../components/NewsCard'
import Icon from '../components/Icon'
import NotFound from './NotFound'
import { news, formatDate, socials } from '../data/site'
import { t } from '../i18n'

export default function ActualiteDetail() {
  const { slug } = useParams()
  const item = news.find((n) => n.slug === slug)
  if (!item) return <NotFound />
  const related = [...news]
    .filter((n) => n.slug !== slug)
    .sort((a, b) => (a.cat === item.cat ? -1 : 0) - (b.cat === item.cat ? -1 : 0) || b.date.localeCompare(a.date))
    .slice(0, 3)
  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''

  return (
    <>
      <PageHeader
        title={item.title}
        eyebrow={`${item.tag} · ${formatDate(item.date)}`}
        image={item.image}
        crumbs={[{ label: t('page.actualites.title'), to: '/actualites' }]}
      />
      <section className="section">
        <div className="container article">
          <Reveal as="article" className="prose article__body">
            <figure className="detail__figure">
              <img src={item.image} alt="" />
            </figure>
            <p className="article__date">
              <Icon name="CalendarBlank" size={18} /> Publié le <time dateTime={item.date}>{formatDate(item.date)}</time>
            </p>
            {item.body.map((p, i) => (
              <p key={i} className={i === 0 ? 'lead' : undefined}>
                {p}
              </p>
            ))}
            <p className="detail__source">
              <a href={item.source} target="_blank" rel="noopener noreferrer" className="link-arrow">
                Lire l’article complet sur ageroute.ci <Icon name="ArrowUpRight" size={16} weight="bold" />
              </a>
            </p>
            <div className="share">
              <span>Partager</span>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Partager sur Facebook"
              >
                <Icon name="FacebookLogo" size={18} weight="fill" />
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Partager sur LinkedIn"
              >
                <Icon name="LinkedinLogo" size={18} weight="fill" />
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(item.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Partager sur X"
              >
                <Icon name="XLogo" size={18} weight="fill" />
              </a>
            </div>
            <Link to="/actualites" className="link-arrow back-link">
              <Icon name="ArrowLeft" size={16} weight="bold" /> Toutes les actualités
            </Link>
          </Reveal>
          <aside className="article__aside">
            <div className="aside-card">
              <h2>Suivez l’AGEROUTE</h2>
              <ul className="follow">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer">
                      <Icon name={s.icon} size={20} weight="fill" /> {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--paper" aria-labelledby="more-news">
        <div className="container">
          <h2 id="more-news" className="row-head__title">
            À lire aussi
          </h2>
          <Reveal className="news-grid" stagger={0.08}>
            {related.map((n) => (
              <NewsCard key={n.slug} item={n} />
            ))}
          </Reveal>
        </div>
      </section>
    </>
  )
}
