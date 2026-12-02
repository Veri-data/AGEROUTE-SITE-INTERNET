import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const KEY = 'ageroute-cookies'

/**
 * Bandeau d'information : le site n'utilise que des cookies techniques.
 */
export default function CookieNotice() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setShow(true)
    } catch {
      setShow(false)
    }
  }, [])

  const close = (value) => {
    try {
      localStorage.setItem(KEY, value)
    } catch {
      /* stockage indisponible : on ferme simplement le bandeau */
    }
    setShow(false)
  }

  if (!show) return null
  return (
    <div className="cookie" role="region" aria-label="Information sur les cookies">
      <p>
        Ce site n’utilise que des cookies techniques, nécessaires à son bon fonctionnement. Aucun suivi publicitaire.{' '}
        <Link to="/confidentialite">En savoir plus</Link>
      </p>
      <div className="cookie__actions">
        <button type="button" className="btn btn--primary btn--sm" onClick={() => close('ok')}>
          <span>J’ai compris</span>
        </button>
      </div>
    </div>
  )
}
