import { useEffect, useMemo, useRef, useState } from 'react'
import data from '../data/portfolioData.json'
import { NAV_ITEMS, NAV_LABELS } from '../data/nav'

export default function CommandPalette({ open, onClose, onNavClick, onToggleTheme, onToggleLang, lang, theme }) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const [copied, setCopied] = useState(false)
  const inputRef = useRef(null)

  const labels = NAV_LABELS[lang]
  const projects = data.projects[lang]

  const items = useMemo(() => {
    const q = query.trim().toLowerCase()
    const isPt = lang === 'pt'

    const all = [
      ...NAV_ITEMS.map((id, i) => ({
        id: `nav-${id}`,
        group: isPt ? 'Navegação' : 'Navigation',
        icon: 'fa-arrow-right',
        label: `${labels[id]}`,
        hint: `0${i + 1}`,
        action: () => {
          onNavClick(id)
          onClose()
        },
      })),
      ...projects.map((p) => {
        const url = (p.live && p.live !== '#') ? p.live : p.github
        return {
          id: `proj-${p.title}`,
          group: isPt ? 'Projetos' : 'Projects',
          icon: p.icon,
          label: p.title,
          hint: p.tags.slice(0, 2).join(' · '),
          action: () => {
            if (url && url !== '#') window.open(url, '_blank', 'noopener,noreferrer')
            onClose()
          },
        }
      }),
      {
        id: 'act-theme',
        group: isPt ? 'Ações' : 'Actions',
        icon: theme === 'dark' ? 'fa-sun' : 'fa-moon',
        label: isPt
          ? `Mudar para modo ${theme === 'dark' ? 'claro' : 'escuro'}`
          : `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`,
        hint: 'Theme',
        action: () => {
          onToggleTheme()
          onClose()
        },
      },
      {
        id: 'act-lang',
        group: isPt ? 'Ações' : 'Actions',
        icon: 'fa-globe',
        label: isPt ? 'Mudar idioma para Inglês (EN)' : 'Switch language to Portuguese (PT)',
        hint: lang === 'en' ? 'PT' : 'EN',
        action: () => {
          onToggleLang()
          onClose()
        },
      },
      {
        id: 'act-email',
        group: isPt ? 'Ações' : 'Actions',
        icon: copied ? 'fa-check' : 'fa-copy',
        label: copied
          ? (isPt ? 'Email copiado!' : 'Email copied!')
          : (isPt ? `Copiar email (${data.contact.email})` : `Copy email (${data.contact.email})`),
        hint: 'Clipboard',
        action: async () => {
          try {
            await navigator.clipboard.writeText(data.contact.email)
            setCopied(true)
            setTimeout(() => {
              setCopied(false)
              onClose()
            }, 600)
          } catch {
            onClose()
          }
        },
      },
    ]

    if (!q) return all
    return all.filter(
      (item) => item.label.toLowerCase().includes(q) || item.hint.toLowerCase().includes(q)
    )
  }, [query, lang, theme, labels, projects, copied, onNavClick, onClose, onToggleTheme, onToggleLang])

  useEffect(() => {
    if (open) {
      setQuery('')
      setSelected(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  useEffect(() => {
    setSelected(0)
  }, [query])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelected((s) => (items.length ? (s + 1) % items.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelected((s) => (items.length ? (s - 1 + items.length) % items.length : 0))
      } else if (e.key === 'Enter' && items[selected]) {
        e.preventDefault()
        items[selected].action()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, items, selected, onClose])

  if (!open) return null

  return (
    <div className="cmdk-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Command palette">
      <div className="cmdk-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cmdk-input-wrap">
          <i className="fas fa-magnifying-glass cmdk-search-icon" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            className="cmdk-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === 'pt' ? 'Pesquisar secções, projetos ou ações...' : 'Search sections, projects, or actions...'}
            aria-label="Search commands"
          />
          <kbd className="cmdk-esc">ESC</kbd>
        </div>

        <div className="cmdk-list" role="listbox">
          {items.length === 0 ? (
            <p className="cmdk-empty">{lang === 'pt' ? 'Sem resultados.' : 'No results found.'}</p>
          ) : (
            items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={idx === selected}
                className={`cmdk-item${idx === selected ? ' active' : ''}`}
                onMouseEnter={() => setSelected(idx)}
                onClick={item.action}
              >
                <i className={`fas ${item.icon} cmdk-item-icon`} aria-hidden="true" />
                <span className="cmdk-item-label">{item.label}</span>
                <span className="cmdk-item-hint">{item.hint}</span>
              </button>
            ))
          )}
        </div>

        <div className="cmdk-footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> {lang === 'pt' ? 'navegar' : 'move'}</span>
          <span><kbd>↵</kbd> {lang === 'pt' ? 'abrir' : 'open'}</span>
          <span><kbd>ESC</kbd> {lang === 'pt' ? 'fechar' : 'close'}</span>
        </div>
      </div>
    </div>
  )
}
