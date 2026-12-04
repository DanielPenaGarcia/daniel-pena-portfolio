import { profile } from '../data/portfolio'
import { useLanguage } from '../i18n/LanguageContext'

export function Footer() {
  const { copy } = useLanguage()

  return (
    <footer className="site-footer section-shell">
      <p><span aria-hidden="true">DP</span> {profile.name}</p>
      <p>{copy.footer}</p>
    </footer>
  )
}
