import { useEffect, useState } from 'react'
import { NAV_ITEMS, NAV_LABELS } from '../data/nav'
import data from '../data/portfolioData.json'

export default function MobileNav({ activeSection, onNavClick, lang }) {
  const [open, setOpen] = useState(false)
  const labels = NAV_LABELS[lang]
  const displayName = data.personal.fullName || data.personal.name

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 768) setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const handleSelect = (id) => {
    setOpen(false)
    onNavClick(id)
  }

  return (
    <>
      <button
        type="button"
        className={`mobile-menu-btn ctrl-btn${open ? ' open' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        aria-label={open ? (lang === 'pt' ? 'Fechar menu' : 'Close menu') : (lang === 'pt' ? 'Abrir menu' : 'Open menu')}
      >
        <span className="hamburger" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <div
        className={`mobile-backdrop${open ? ' open' : ''}`}
        onClick={() => setOpen(false)}
        aria-hidden={!open}
      />

      <nav
        id="mobile-nav-drawer"
        className={`mobile-drawer${open ? ' open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        <div className="mobile-drawer-header">
          <span className="mobile-drawer-title">{displayName}</span>
          <span className="mobile-drawer-sub">{labels[activeSection]}</span>
        </div>

        <ul className="mobile-drawer-list">
          {NAV_ITEMS.map((id, i) => (
            <li key={id}>
              <button
                type="button"
                className={`mobile-nav-link${activeSection === id ? ' active' : ''}`}
                onClick={() => handleSelect(id)}
                tabIndex={open ? 0 : -1}
                aria-current={activeSection === id ? 'true' : undefined}
              >
                <span className="nav-index">0{i + 1}</span>
                <span className="mobile-nav-label">{labels[id]}</span>
                <i className="fas fa-arrow-right mobile-nav-arrow" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
