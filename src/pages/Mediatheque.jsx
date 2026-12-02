import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import AnchorNav from '../components/AnchorNav'
import Lightbox from '../components/Lightbox'
import Icon from '../components/Icon'
import Button from '../components/Button'
import { projects, projectFamilies, videos, documents, coverImages, externalLinks, formatDate } from '../data/site'
import { img } from '../data/img'
import { t, tx } from '../i18n'

const albums = projects.filter((p) => p.photos.length > 0)

/**
 * Médiathèque (cahier des charges §4, « Actualités & Médiathèque ») :
 * photothèque des ouvrages, vidéos et publications.
 */
export default function Mediatheque() {
  const [family, setFamily] = useState('')
  const [album, setAlbum] = useState(null)
  const [index, setIndex] = useState(null)
  const shown = albums.filter((a) => !family || projectFamilies.find((f) => f.id === family).types.includes(a.cat))
  const photoCount = albums.reduce((n, a) => n + a.photos.length, 0)

  const openAlbum = (a) => {
    setAlbum(a)
    setIndex(0)
  }

  return (
    <>
      <PageHeader
        title={t('page.mediatheque.title')}
        eyebrow={t('nav.media')}
        lead="Albums photo des ouvrages, reportages AGEROUTE Impact et publications officielles."
        image={coverImages.mediatheque}
        crumbs={[{ label: t('page.actualites.title'), to: '/actualites' }]}
      />
      <AnchorNav
        items={[
          { id: 'phototheque', label: t('page.mediatheque.photos'), icon: 'Images' },
          { id: 'videos', label: t('page.mediatheque.videos'), icon: 'VideoCamera' },
          { id: 'publications', label: t('page.mediatheque.pubs'), icon: 'FileText' },
        ]}
      />

      {/* ---- Photothèque ---- */}
      <section className="section" id="phototheque" aria-labelledby="photos-title">
        <div className="container">
          <SectionHead
            id="photos-title"
            layout="row"
            eyebrow={t('page.mediatheque.photos')}
            title={['Nos ouvrages', 'en images.']}
            intro={t('page.mediatheque.photos.intro', { a: albums.length, p: photoCount })}
          />
          <div className="tabs" role="group" aria-label={t('page.realisations.families')}>
            {[{ id: '', label: t('docs.all') }, ...projectFamilies.map((f) => ({ id: f.id, label: tx(f.label) }))].map((f) => (
              <button key={f.id || 'all'} type="button" className={`tabs__btn${family === f.id ? ' is-active' : ''}`} aria-pressed={family === f.id} onClick={() => setFamily(f.id)}>
                {f.label}
              </button>
            ))}
          </div>
          <Reveal as="ul" className="albums" stagger={0.05} key={family}>
            {shown.map((a) => (
              <li key={a.slug} className="album">
                <button type="button" className="album__btn" onClick={() => openAlbum(a)}>
                  <span className="album__media">
                    <img src={a.photos[0]} alt="" loading="lazy" decoding="async" />
                    <span className="album__count">
                      <Icon name="Images" size={16} /> {a.photos.length}
                    </span>
                  </span>
                  <span className="album__body">
                    <span className="album__title">{a.title}</span>
                    <span className="album__meta">{a.location}</span>
                  </span>
                  <span className="sr-only">{t('page.mediatheque.openAlbum', { n: a.photos.length })}</span>
                </button>
                <Link to={`/projets/${a.slug}`} className="album__link">
                  {t('project.see')} <Icon name="ArrowRight" size={14} weight="bold" />
                </Link>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---- Vidéos ---- */}
      <section className="section section--navy on-dark" id="videos" aria-labelledby="videos-title">
        <div className="container">
          <div className="row-head">
            <div>
              <span className="eyebrow">{t('page.mediatheque.videos')}</span>
              <h2 id="videos-title">AGEROUTE Impact et reportages</h2>
            </div>
            <Button href={externalLinks.youtube} icon="YoutubeLogo">
              {t('page.mediatheque.youtube')}
            </Button>
          </div>
          <Reveal as="ul" className="video-grid" stagger={0.06}>
            {videos.map((v) => (
              <li key={v.url}>
                <a href={v.url} target="_blank" rel="noopener noreferrer" className="video-card">
                  <span className="video-card__play">
                    <Icon name="Play" size={22} weight="fill" />
                  </span>
                  <span className="video-card__tag">{v.tag}</span>
                  <span className="video-card__title">{v.title}</span>
                  <span className="sr-only">({t('a11y.newTab')})</span>
                </a>
              </li>
            ))}
            <li className="yt-card-wrap">
              <a href={externalLinks.youtube} target="_blank" rel="noopener noreferrer" className="yt-card">
                <img src={img('slide-pont-jacqueville.jpg')} alt="" loading="lazy" />
                <span className="yt-card__body">
                  <Icon name="YoutubeLogo" size={40} weight="fill" />
                  <span>
                    <strong>La chaîne YouTube de l’AGEROUTE</strong>
                    Reportages, inaugurations et visites de chantiers.
                  </span>
                  <Icon name="ArrowUpRight" size={24} weight="bold" className="yt-card__go" />
                </span>
                <span className="sr-only">({t('a11y.newTab')})</span>
              </a>
            </li>
          </Reveal>
        </div>
      </section>

      {/* ---- Publications ---- */}
      <section className="section" id="publications" aria-labelledby="pubs-title">
        <div className="container">
          <div className="row-head">
            <div>
              <span className="eyebrow">{t('page.mediatheque.pubs')}</span>
              <h2 id="pubs-title">Rapports, règlements et QHSE</h2>
            </div>
            <Link to="/documentation" className="link-arrow">
              {t('page.mediatheque.allPubs')} <Icon name="ArrowRight" size={16} weight="bold" />
            </Link>
          </div>
          <Reveal as="ul" className="pub-cards" stagger={0.06}>
            {[...documents]
              .sort((a, b) => (b.date || '0').localeCompare(a.date || '0'))
              .slice(0, 6)
              .map((d) => (
                <li key={d.title}>
                  <a href={d.file || d.url} target="_blank" rel="noopener noreferrer" className="pub-card">
                    <Icon name={d.pdf || d.file ? 'FilePdf' : 'FileText'} size={32} weight="light" />
                    <span className="pub-card__meta">
                      {d.cat}
                      {d.date && ` · ${formatDate(d.date, { month: 'short', year: 'numeric' })}`}
                    </span>
                    <span className="pub-card__title">{d.title}</span>
                    <span className="sr-only">({t('a11y.newTab')})</span>
                  </a>
                </li>
              ))}
          </Reveal>
        </div>
      </section>

      {album && (
        <Lightbox
          items={album.photos.map((src, i) => ({ src, cap: `${album.title}, photo ${i + 1}` }))}
          index={index}
          onClose={() => {
            setIndex(null)
            setAlbum(null)
          }}
          onChange={setIndex}
        />
      )}
    </>
  )
}
