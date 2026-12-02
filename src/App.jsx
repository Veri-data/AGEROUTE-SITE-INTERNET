import { useEffect, lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { ScrollTrigger } from './lib/gsap'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import ScrollToTop from './components/ScrollToTop'
import CookieNotice from './components/CookieNotice'
import useAutoAnimate from './lib/useAutoAnimate'

// Code-splitting : chaque page est chargée à la demande
const Home = lazy(() => import('./pages/Home'))
const Agence = lazy(() => import('./pages/Agence'))
const MotDuDG = lazy(() => import('./pages/MotDuDG'))
const Representations = lazy(() => import('./pages/Representations'))
const Conseils = lazy(() => import('./pages/Conseils'))
const Reseau = lazy(() => import('./pages/Reseau'))
const Sensibilisation = lazy(() => import('./pages/Sensibilisation'))
const Projets = lazy(() => import('./pages/Projets'))
const ProjetDetail = lazy(() => import('./pages/ProjetDetail'))
const AppelsOffres = lazy(() => import('./pages/AppelsOffres'))
const Actualites = lazy(() => import('./pages/Actualites'))
const ActualiteDetail = lazy(() => import('./pages/ActualiteDetail'))
const Documentation = lazy(() => import('./pages/Documentation'))
const Contact = lazy(() => import('./pages/Contact'))
const PlanDuSite = lazy(() => import('./pages/PlanDuSite'))
const Legal = lazy(() => import('./pages/Legal'))
const NotFound = lazy(() => import('./pages/NotFound'))

/**
 * Remonte en haut à chaque changement de page, ou rejoint l'ancre (#id)
 * une fois la page chargée. Recalcule ensuite les déclencheurs GSAP.
 */
function ScrollManager() {
  const { pathname, hash, search } = useLocation()
  useEffect(() => {
    const timers = []
    if (hash) {
      // On réajuste tant que la page se met en place, sauf si l'internaute a défilé entre-temps
      let expected = null
      const tryScroll = () => {
        if (expected !== null && Math.abs(window.scrollY - expected) > 60) return
        const el = document.getElementById(decodeURIComponent(hash.slice(1)))
        if (el) {
          el.scrollIntoView({ block: 'start' })
          expected = window.scrollY
        }
      }
      ;[0, 150, 450, 900, 1600, 2600].forEach((d) => timers.push(setTimeout(tryScroll, d)))
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }
    ;[200, 700, 1500].forEach((d) => timers.push(setTimeout(() => ScrollTrigger.refresh(), d)))
    return () => timers.forEach(clearTimeout)
    // Un changement de filtre (?filtre=) ne doit pas faire remonter la page
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, hash])
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 300)
    return () => clearTimeout(t)
  }, [search])
  // Les images chargées en différé décalent la page : on recalcule les déclencheurs
  useEffect(() => {
    let timer = 0
    let last = document.body.scrollHeight
    const ro = new ResizeObserver(() => {
      const h = document.body.scrollHeight
      if (Math.abs(h - last) < 2) return
      last = h
      clearTimeout(timer)
      timer = setTimeout(() => ScrollTrigger.refresh(), 150)
    })
    ro.observe(document.body)
    return () => {
      ro.disconnect()
      clearTimeout(timer)
    }
  }, [])
  return null
}

export default function App() {
  useAutoAnimate()
  return (
    <>
      <ScrollProgress />
      <ScrollManager />
      <Header />
      <main id="contenu" tabIndex={-1}>
        <Suspense fallback={<div className="page-loader" aria-hidden="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/agence" element={<Agence />} />
            <Route path="/agence/mot-du-directeur-general" element={<MotDuDG />} />
            <Route path="/agence/representations" element={<Representations />} />
            <Route path="/agence/conseils" element={<Conseils />} />
            <Route path="/reseau" element={<Reseau />} />
            <Route path="/sensibilisation" element={<Sensibilisation />} />
            <Route path="/projets" element={<Projets />} />
            <Route path="/projets/:slug" element={<ProjetDetail />} />
            <Route path="/appels-d-offres" element={<AppelsOffres />} />
            <Route path="/actualites" element={<Actualites />} />
            <Route path="/actualites/:slug" element={<ActualiteDetail />} />
            <Route path="/documentation" element={<Documentation />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/plan-du-site" element={<PlanDuSite />} />
            <Route path="/mentions-legales" element={<Legal kind="mentions" />} />
            <Route path="/confidentialite" element={<Legal kind="confidentialite" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <ScrollToTop />
      <CookieNotice />
    </>
  )
}
