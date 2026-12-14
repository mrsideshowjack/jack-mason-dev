import { useEffect, useRef, useState } from 'react'
import { LOCALE_LABELS, useI18n } from '@/i18n/context'
import type { Locale } from '@/types'

interface LocaleSwitcherProps {
  className?: string
}

export function LocaleSwitcher({ className = '' }: LocaleSwitcherProps) {
  const { locale, setLocale, availableLocales, messages } = useI18n()
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return undefined

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        event.target instanceof Node &&
        !containerRef.current.contains(event.target)
      ) {
        setOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    window.addEventListener('mousedown', handlePointerDown)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('mousedown', handlePointerDown)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  const handleSelect = (nextLocale: Locale) => {
    setLocale(nextLocale)
    setOpen(false)
    triggerRef.current?.focus()
  }

  return (
    <div ref={containerRef} className={`locale-switcher ${className}`.trim()}>
      <button
        ref={triggerRef}
        type="button"
        className="locale-trigger"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={messages.localeSwitcher.changeLanguage}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>{LOCALE_LABELS[locale]}</span>
        <span className={`locale-caret ${open ? 'is-open' : ''}`} aria-hidden="true">
          ▾
        </span>
      </button>

      {open && (
        <ul className="locale-dropdown" aria-label={messages.localeSwitcher.availableLanguages}>
          {availableLocales.map((item) => {
            const isActive = item === locale
            return (
              <li key={item}>
                <button
                  type="button"
                  className={`locale-option ${isActive ? 'is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => handleSelect(item)}
                >
                  <span>{LOCALE_LABELS[item]}</span>
                  {isActive && (
                    <span className="locale-check" aria-hidden="true">
                      ✓
                    </span>
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
