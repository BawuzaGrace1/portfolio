// Real link when href exists, otherwise a clearly disabled placeholder (never a fake URL).
export default function SmartLink({ href, label, className = '', children, download }) {
  if (href) return <a href={href} className={className} aria-label={label} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" download={download ? true : undefined}>{children}</a>
  return <span className={`${className} is-placeholder`} role="link" aria-disabled="true" aria-label={`${label} (not added yet)`} title={`${label}: add it in src/data/site.js`}>{children}</span>
}
