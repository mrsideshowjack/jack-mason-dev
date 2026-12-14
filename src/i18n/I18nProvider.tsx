import { useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  AVAILABLE_LOCALES,
  I18nContext,
  MESSAGES,
  STORAGE_KEY,
  type I18nContextValue,
} from '@/i18n/context'
import type { Locale } from '@/types'

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === 'en' || stored === 'ja') return stored
  return 'en'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale)

  useEffect(() => {
    document.documentElement.lang = locale
    try {
      window.localStorage.setItem(STORAGE_KEY, locale)
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [locale])

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      setLocale: setLocaleState,
      messages: MESSAGES[locale],
      availableLocales: AVAILABLE_LOCALES,
    }),
    [locale],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
