import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons'
import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio'
import { useLanguage } from '../i18n/LanguageContext'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { language, copy, setLanguage } = useLanguage()

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false)
    window.addEventListener('hashchange', closeMenu)
    return () => window.removeEventListener('hashchange', closeMenu)
  }, [])

  return (
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label={`${profile.shortName}, ${copy.menu.home}`}>
        <span className="brand-mark" aria-hidden="true">DP</span>
        <span className="brand-name">{profile.shortName}</span>
      </a>

      <button
        className="menu-button"
        type="button"
        aria-label={menuOpen ? copy.menu.close : copy.menu.open}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
      >
        <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
      </button>

      <nav
        id="primary-navigation"
        className={`primary-navigation ${menuOpen ? 'is-open' : ''}`}
        aria-label={copy.menu.navigation}
      >
        {copy.navigation.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}
          </a>
        ))}
        <div className="language-toggle" role="group" aria-label={copy.languageSelector}>
          {(['es', 'en'] as const).map((option) => (
            <button
              type="button"
              key={option}
              aria-pressed={language === option}
              onClick={() => setLanguage(option)}
            >
              {option.toUpperCase()}
            </button>
          ))}
        </div>
      </nav>
    </header>
  )
}
