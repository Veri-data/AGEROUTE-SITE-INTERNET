import { Fragment } from 'react'

/**
 * Découpe un titre en mots masqués pour une entrée "par lignes".
 * Le texte complet reste lisible par les lecteurs d'écran.
 */
export default function SplitWords({ text }) {
  const words = text.split(' ')
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="split-word">
              <span>{w}</span>
            </span>
            {i < words.length - 1 && ' '}
          </Fragment>
        ))}
      </span>
    </>
  )
}
