import { Link } from 'react-router-dom'
import Icon from './Icon'

/**
 * Bouton / lien d'action. `to` = route interne, `href` = lien externe, fichier ou mailto.
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  size,
  icon = 'ArrowRight',
  className = '',
  children,
  ...rest
}) {
  const cls = `btn btn--${variant}${size ? ` btn--${size}` : ''} ${className}`.trim()
  const content = (
    <>
      <span>{children}</span>
      {icon && <Icon name={icon} size={size === 'sm' ? 16 : 18} weight="bold" />}
    </>
  )
  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {content}
      </Link>
    )
  }
  if (href) {
    const external = /^https?:/.test(href)
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {content}
      </a>
    )
  }
  return (
    <button className={cls} {...rest}>
      {content}
    </button>
  )
}
