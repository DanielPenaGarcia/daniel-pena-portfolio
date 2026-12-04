import type { SimpleIcon } from 'simple-icons'

interface BrandIconProps {
  icon: SimpleIcon
  title: string
}

export function BrandIcon({ icon, title }: BrandIconProps) {
  return (
    <span className="brand-icon-frame">
      <svg
        className="brand-icon"
        role="img"
        aria-label={`${title}, logo`}
        viewBox="0 0 24 24"
        data-brand-color={`#${icon.hex}`}
      >
        <path d={icon.path} fill="currentColor" />
      </svg>
    </span>
  )
}
