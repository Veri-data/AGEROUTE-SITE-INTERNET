import { useEffect, useRef, useState } from 'react'
import { MOTION_OK } from '../lib/gsap'

let apiPromise = null

/** Charge une seule fois l'API IFrame de YouTube. */
function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT)
  if (apiPromise) return apiPromise
  apiPromise = new Promise((resolve) => {
    const previous = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      previous?.()
      resolve(window.YT)
    }
    const s = document.createElement('script')
    s.src = 'https://www.youtube.com/iframe_api'
    s.async = true
    document.head.appendChild(s)
  })
  return apiPromise
}

/**
 * Vidéo YouTube en fond d'écran : muette, en boucle sur [start, end], sans contrôles
 * ni interaction. L'affiche reste visible tant que la lecture n'a pas réellement démarré,
 * ce qui sert aussi de repli si la vidéo est bloquée ou si le mouvement est réduit.
 */
export default function HeroVideo({ youtubeId, start = 0, end, poster }) {
  const hostRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!window.matchMedia(MOTION_OK).matches) return
    let player
    let revealTimer = 0
    let cancelled = false
    loadYouTubeApi().then((YT) => {
      if (cancelled || !hostRef.current) return
      player = new YT.Player(hostRef.current, {
        videoId: youtubeId,
        host: 'https://www.youtube-nocookie.com',
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          cc_load_policy: 0,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          start,
          ...(end ? { end } : {}),
          origin: window.location.origin,
        },
        events: {
          onReady: (e) => {
            e.target.mute()
            // Pas de sous-titres automatiques (« [Musique] ») sur un fond décoratif
            e.target.unloadModule?.('captions')
            e.target.unloadModule?.('cc')
            e.target.setPlaybackQuality?.('hd1080')
            e.target.playVideo()
          },
          onStateChange: (e) => {
            // L'affiche reste encore 3 s : le temps que l'habillage YouTube disparaisse
            if (e.data === YT.PlayerState.PLAYING && !revealTimer) {
              e.target.unloadModule?.('captions')
              revealTimer = setTimeout(() => setPlaying(true), 3000)
            }
            if (e.data === YT.PlayerState.ENDED) {
              e.target.seekTo(start, true)
              e.target.playVideo()
            }
          },
        },
      })
    })
    return () => {
      cancelled = true
      clearTimeout(revealTimer)
      player?.destroy?.()
    }
  }, [youtubeId, start, end])

  return (
    <div className={`hero-video${playing ? ' is-playing' : ''}`} aria-hidden="true">
      <div className="hero-video__frame">
        <div ref={hostRef} />
      </div>
      {poster && <img className="hero-video__poster" src={poster} alt="" fetchpriority="high" />}
    </div>
  )
}
