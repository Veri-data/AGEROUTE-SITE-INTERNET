import { openMail } from './mail'

/**
 * Envoi d'un formulaire. Si un point d'accès est configuré (variable
 * d'environnement VITE_*_ENDPOINT), les données lui sont transmises en JSON ;
 * sinon, la messagerie de l'internaute s'ouvre avec un e-mail pré-rempli.
 * @returns {Promise<{ ok: boolean, viaMail?: boolean }>}
 */
export async function submitForm({ endpoint, payload, mail }) {
  if (!endpoint) {
    openMail(mail)
    return { ok: true, viaMail: true }
  }
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    })
    return { ok: res.ok }
  } catch {
    return { ok: false }
  }
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
