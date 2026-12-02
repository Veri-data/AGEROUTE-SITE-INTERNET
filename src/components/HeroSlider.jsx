import { useEffect, useRef, useState } from 'react'
import { heroSlides, heroVideo } from '../data/site'
import { gsap, useMotion, MOTION_OK, EASE } from '../lib/gsap'
import { useConsent } from '../lib/consent'
import { t } from '../i18n'
import Icon from './Icon'
import Button from './Button'
import HeroVideo from './HeroVideo'
import { gallery } from '../data/img'

const pad = (n) => String(n).padStart(2, '0')

/**
 * Fond d'une diapositive : vidéo si `slide.video` est renseigné (l'image sert
 * alors d'affiche), sinon photo. La vidéo ne joue que sur la diapositive active.
 */
function SlideMedia({ slide, active, first }) {
  const videoRef = useRef(null)
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (active && window.matchMedia(MOTION_OK).matches) {
      v.currentTime = 0
      v.play().catch(() => {})
    } else {
      v.pause()
    }
  }, [active])

  const cls = `hero__layer${active ? ' is-active' : ''}`
  if (slide.video) {
    return (
      <video
        ref={videoRef}
        className={cls}
        poster={slide.image}
        muted
        loop
        playsInline
        preload={first ? 'auto' : 'metadata'}
      >
        <source src={slide.video} type="video/mp4" />
      </video>
    )
  }
  return (
    <img
      src={slide.image}
      alt=""
      className={cls}
      loading={first ? 'eager' : 'lazy'}
      fetchpriority={first ? 'high' : undefined}
      decoding="async"
    />
  )
}

export default function HeroSlider() {
  const ref = useRef(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const { allowed } = useConsent()
  // La vidéo YouTube n'est chargée qu'avec le consentement « médias » ; sinon, diaporama photo.
  const withVideo = heroVideo.enabled && allowed('media')
  // Fond vidéo : les textes tournent toutes les 8 s. Fond photo : une photo toutes les 4 s.
  const DURATION = withVideo ? 8000 : 4000
  const count = heroSlides.length
  const go = (step) => setIndex((i) => (i + step + count) % count)

  useEffect(() => {
    if (paused || !window.matchMedia(MOTION_OK).matches) return
    const id = setTimeout(() => setIndex((i) => (i + 1) % count), DURATION)
    return () => clearTimeout(id)
  }, [index, paused, count, DURATION])

  // Entrée du texte de la diapositive active
  useMotion(() => {
    const slide = ref.current.querySelector(`[data-slide="${index}"]`)
    gsap
      .timeline({ defaults: { ease: EASE } })
      .fromTo(slide.querySelectorAll('.hero__line > span'), { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.1 }, 0.15)
      .fromTo(slide.querySelectorAll('.hero__fade'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 }, 0.45)
  }, [index])

  // Navigation : entrée unique au chargement
  useMotion(() => {
    gsap.fromTo(
      ref.current.querySelectorAll('.hero__nav > *'),
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, delay: 0.7, ease: EASE },
    )
  })

  // Parallaxe légère du fond
  useMotion(() => {
    gsap.to(ref.current.querySelector('.hero__media'), {
      yPercent: 14,
      ease: 'none',
      scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
    })
  })

  return (
    <section
      className="hero on-dark"
      ref={ref}
      aria-roledescription={t('hero.carousel')}
      aria-label={t('hero.label')}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="hero__media" aria-hidden="true">
        {withVideo ? (
          <HeroVideo
            youtubeId={heroVideo.youtubeId}
            start={heroVideo.start}
            end={heroVideo.end}
            poster={gallery(82)[2] || heroSlides[0].image}
          />
        ) : (
          heroSlides.map((s, i) => <SlideMedia key={s.image} slide={s} active={i === index} first={i === 0} />)
        )}
      </div>
      <div className="hero__shade" />

      <h1 className="sr-only">{t('hero.h1')}</h1>
      <div className="container hero__stage">
        {heroSlides.map((s, i) => (
          <div
            key={s.image}
            data-slide={i}
            className={`hero__slide${i === index ? ' is-active' : ''}`}
            aria-hidden={i !== index}
            role="group"
            aria-roledescription={t('hero.slide')}
            aria-label={t('hero.of', { i: i + 1, n: count })}
          >
            <span className="eyebrow hero__fade">{s.eyebrow}</span>
            <h2 className="hero__title">
              <span className="hero__line">
                <span>{s.title[0]}</span>
              </span>
              <span className="hero__line hero__line--accent">
                <span>{s.title[1]}</span>
              </span>
            </h2>
            <p className="hero__text hero__fade">{s.text}</p>
            <div className="hero__actions hero__fade">
              <Button to="/projets" tabIndex={i === index ? 0 : -1}>
                {t('cta.projects')}
              </Button>
              <Button to="/agence" variant="ghost" tabIndex={i === index ? 0 : -1}>
                {t('cta.agency')}
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="container hero__bottom">
        <div className="hero__nav" role="group" aria-label={t('hero.choose')}>
          <button type="button" className="hero__arrow" onClick={() => go(-1)} aria-label={t('hero.prev')}>
            <Icon name="ArrowLeft" size={20} weight="bold" />
          </button>
          <p className="hero__count" aria-live="polite">
            <strong>{pad(index + 1)}</strong> <span>/ {pad(count)}</span>
          </p>
          <button type="button" className="hero__arrow" onClick={() => go(1)} aria-label={t('hero.next')}>
            <Icon name="ArrowRight" size={20} weight="bold" />
          </button>
          <ol className="hero__bars">
            {heroSlides.map((s, i) => (
              <li key={s.image}>
                <button
                  type="button"
                  className={`hero__bar${i === index ? ' is-active' : ''}${paused ? ' is-paused' : ''}`}
                  aria-label={`${t('hero.slideN', { i: i + 1 })} : ${s.title.join(' ')}`}
                  aria-current={i === index}
                  onClick={() => setIndex(i)}
                >
                  <span style={{ animationDuration: `${DURATION}ms` }} />
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
