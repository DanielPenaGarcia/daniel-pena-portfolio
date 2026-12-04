import type { SimpleIcon } from 'simple-icons'

interface BrandIconProps {
  icon: SimpleIcon
  title: string
}

export function BrandIcon({ icon, title }: BrandIconProps) {
  return (
    <svg
      className="brand-icon"
      role="img"
      aria-label={`${title}, logotipo`}
      viewBox="0 0 24 24"
      style={{ color: `#${icon.hex}` }}
    >
      <path d={icon.path} fill="currentColor" />
    </svg>
  )
}
