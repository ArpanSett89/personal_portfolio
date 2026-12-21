import { useEffect, useState } from 'react'
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons'
import type { Theme } from '../hooks/useTheme'

export interface NavItem {
  label: string
  href: string
}

interface NavbarProps {
  name: string
  initials: string
  handle: string
  specialization: string
  navItems: readonly NavItem[]
  theme: Theme
  onToggleTheme: () => void
}

export function Navbar({
  name,
  initials,
  handle,
  specialization,
  navItems,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeHref, setActiveHref] = useState('#about')

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      setIsScrolled(scrollTop > 18)

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0
      setScrollProgress(progress)

      const sectionIds = navItems.map((item) => item.href.slice(1))
      let current = navItems[0]?.href ?? '#about'

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 140) {
            current = `#${id}`
          }
        }
      }

      setActiveHref(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [navItems])

  return (
    <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#about" className="brand-link" aria-label={`${name} — ${specialization}`}>
          <span className="brand-mark">
            <span className="brand-mark-text">{initials}</span>
          </span>
          <span className="brand-details">
            <span className="brand-name-row">
              <span className="brand-name">{name}</span>
              <span className="brand-online-dot" aria-hidden="true" />
            </span>
            <span className="brand-subtitle-rotator">
              <span className="brand-subtitle-default">{specialization}</span>
              <span className="brand-subtitle-hover">{handle}</span>
            </span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link ${activeHref === item.href ? 'is-active' : ''}`}
              style={{ animationDelay: `${120 + index * 45}ms` }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            role="switch"
            aria-checked={theme === 'dark'}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className={`theme-switch ${theme === 'light' ? 'is-light' : 'is-dark'}`}
            onClick={onToggleTheme}
            data-cursor={theme === 'dark' ? 'Light' : 'Dark'}
          >
            <span className="theme-switch-thumb" aria-hidden="true" />
            <span className={`theme-switch-icon ${theme === 'light' ? 'is-active' : ''}`}>
              <SunIcon />
            </span>
            <span className={`theme-switch-icon ${theme === 'dark' ? 'is-active' : ''}`}>
              <MoonIcon />
            </span>
          </button>
          <a href="#contact" className="btn btn-primary btn-sm header-cta">
            Get in touch
          </a>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div
        className="nav-progress-track"
        aria-hidden="true"
      >
        <div
          className="nav-progress-bar"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>

      <nav
        className={`mobile-nav ${mobileMenuOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
      >
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={activeHref === item.href ? 'is-active' : undefined}
            onClick={() => setMobileMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
