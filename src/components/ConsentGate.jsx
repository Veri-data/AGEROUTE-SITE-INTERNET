import Icon from './Icon'
import { t } from '../i18n'
import { useConsent, allowCategory, openPreferences } from '../lib/consent'

/**
 * Affiche `children` seulement si la catégorie de contenus tiers est acceptée.
 * Sinon : un encart explique ce qui sera chargé et permet de l'autoriser.
 */
export default function ConsentGate({ category, children, className = '', title, fallback }) {
  const { allowed } = useConsent()
  if (allowed(category)) return children
  return (
    <div className={`consent-gate ${className}`.trim()}>
      {fallback}
      <div className="consent-gate__box">
        <Icon name={category === 'maps' ? 'MapTrifold' : 'YoutubeLogo'} size={36} weight="light" />
        <p className="consent-gate__title">{title || t(`consent.${category}.title`)}</p>
        <p>{t(`consent.${category}.text`)}</p>
        <div className="consent-gate__actions">
          <button type="button" className="btn btn--primary btn--sm" onClick={() => allowCategory(category)}>
            <span>{t(`consent.${category}.allow`)}</span>
          </button>
          <button type="button" className="consent-gate__link" onClick={openPreferences}>
            {t('cookies.manage')}
          </button>
        </div>
      </div>
    </div>
  )
}
