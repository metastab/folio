import { useState, useEffect } from 'react'
import type { MouseEvent } from 'react'
import './Navbar.css'

interface NavItem {
  id: string
  label: string
  href: string
  index: string
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home', index: '01' },
  { id: 'works', label: 'Works', href: '#works', index: '02' },
  { id: 'studio', label: 'Studio', href: '#studio', index: '03' },
  { id: 'archive', label: 'Archive', href: '#archive', index: '04' },
  { id: 'contact', label: 'Contact', href: '#contact', index: '05' },
]

const THEME_STORAGE_KEY = 'folio-theme'

export default function Navbar() {
  const [activeId, setActiveId] = useState('home')
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return true
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
      if (saved === 'dark') return true
      if (saved === 'light') return false
    } catch {
      // Ignore storage access errors in restricted browser modes
    }
    const attr = document.documentElement.getAttribute('data-theme')
    if (attr === 'dark') return true
    if (attr === 'light') return false
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  const [menuOpen, setMenuOpen] = useState(false)

  // Sync theme changes with DOM attribute and native UI color-scheme
  useEffect(() => {
    const theme = isDark ? 'dark' : 'light'
    document.documentElement.setAttribute('data-theme', theme)
    document.documentElement.style.colorScheme = theme
  }, [isDark])

  // Close menu on Escape
  useEffect(() => {
    if (!menuOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  const toggleTheme = () => {
    const nextDark = !isDark
    setIsDark(nextDark)
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextDark ? 'dark' : 'light')
    } catch {
      // Ignore storage access errors in restricted browser modes
    }
  }

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev)
  }

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    setActiveId(id)
    setMenuOpen(false)

    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <>
      <header className="navbar-header" role="banner">
        <div className="navbar-inner">
          {/* Leftmost side: metastab SVG signature logo */}
          <a
            href="#home"
            className="navbar-logo-link"
            aria-label="Metastab Home"
            onClick={(e) => handleLinkClick(e, 'home')}
          >
            <img
              src="/metastab.svg"
              alt="metastab"
              className="navbar-logo-img logo-light"
            />
            <img
              src="/metastab_v2.svg"
              alt="metastab"
              className="navbar-logo-img logo-dark"
            />
          </a>

          {/* Rightmost side: animated = / x hamburger trigger + theme toggle */}
          <div className="navbar-controls">
            <button
              type="button"
              className={`nav-menu-toggle ${menuOpen ? 'is-open' : ''}`}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="nav-drawer"
              onClick={toggleMenu}
            >
              <span />
              <span />
            </button>

            <button
              type="button"
              className="nav-theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            >
              {isDark ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Left-Anchored Slide-In Navigation Drawer */}
      <div
        className={`nav-drawer-backdrop ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
        onClick={() => setMenuOpen(false)}
        role="presentation"
      >
        <aside
          id="nav-drawer"
          className={`nav-drawer ${menuOpen ? 'is-open' : ''}`}
          aria-label="Navigation Menu"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="nav-drawer-meta">
            <span className="nav-drawer-tag">Navigation</span>
            <span className="nav-drawer-divider" aria-hidden="true" />
            <span className="nav-drawer-tag">Folio</span>
          </div>

          <nav className="nav-drawer-nav" role="navigation" aria-label="Main Navigation">
            <ul className="navbar-list">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id
                return (
                  <li key={item.id} className="navbar-item">
                    <a
                      href={item.href}
                      data-nav-id={item.id}
                      data-active={isActive}
                      className={`nav-link ${isActive ? 'is-active' : ''}`}
                      onClick={(e) => handleLinkClick(e, item.id)}
                    >
                      <span className="nav-link-index" aria-hidden="true">
                        {item.index}
                      </span>
                      <span className="nav-link-label">{item.label}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="nav-drawer-footer">
            <button
              type="button"
              className="nav-drawer-theme-btn"
              onClick={toggleTheme}
            >
              <span>Theme: {isDark ? 'Dark' : 'Light'}</span>
            </button>
            <span className="nav-drawer-edition">v0.2</span>
          </div>
        </aside>
      </div>
    </>
  )
}
