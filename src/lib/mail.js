import { company } from '../data/site'

/**
 * Ouvre la messagerie de l'internaute avec un e-mail pré-rempli adressé à l'AGEROUTE.
 * (Aucun serveur d'envoi n'est encore branché sur le site.)
 */
export function openMail({ subject, lines }) {
  const body = lines.filter(Boolean).join('\n')
  window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
