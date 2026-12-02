/* =========================================================================
   Consentement aux cookies et contenus tiers
   Conforme aux recommandations usuelles (loi ivoirienne n° 2013‑450, RGPD) :
   aucun contenu tiers avant un choix explicite, refus aussi simple que
   l'acceptation, choix modifiable à tout moment, nouveau recueil après 6 mois.
   ========================================================================= */
import { useSyncExternalStore } from 'react'

const KEY = 'ageroute-consent'
const LEGACY_KEY = 'ageroute-cookies'
const VERSION = 1
const MAX_AGE = 1000 * 60 * 60 * 24 * 182

/** Catégories soumises à consentement (les cookies techniques n'en ont pas besoin). */
export const CATEGORIES = ['media', 'maps']

const listeners = new Set()
let consent = read()
let panelOpen = false
let snapshot = { consent, panelOpen }

function read() {
  try {
    localStorage.removeItem(LEGACY_KEY)
    const raw = JSON.parse(localStorage.getItem(KEY) || 'null')
    if (!raw || raw.v !== VERSION || Date.now() - raw.date > MAX_AGE) return null
    return raw
  } catch {
    return null
  }
}

function emit() {
  snapshot = { consent, panelOpen }
  listeners.forEach((l) => l())
}

export function saveConsent(choices) {
  consent = { v: VERSION, date: Date.now(), choices: Object.fromEntries(CATEGORIES.map((c) => [c, Boolean(choices[c])])) }
  panelOpen = false
  try {
    localStorage.setItem(KEY, JSON.stringify(consent))
  } catch {
    /* stockage indisponible : le choix vaut pour la session */
  }
  emit()
}

export const acceptAll = () => saveConsent(Object.fromEntries(CATEGORIES.map((c) => [c, true])))
export const refuseAll = () => saveConsent({})

/** Autorise une seule catégorie (bouton « Afficher la carte » d'un contenu bloqué). */
export const allowCategory = (cat) => saveConsent({ ...(consent?.choices || {}), [cat]: true })

export function openPreferences() {
  panelOpen = true
  emit()
}
export function closePreferences() {
  panelOpen = false
  emit()
}

const subscribe = (l) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function useConsent() {
  const s = useSyncExternalStore(subscribe, () => snapshot, () => snapshot)
  return {
    decided: Boolean(s.consent),
    choices: s.consent?.choices || {},
    allowed: (cat) => Boolean(s.consent?.choices?.[cat]),
    panelOpen: s.panelOpen,
  }
}
