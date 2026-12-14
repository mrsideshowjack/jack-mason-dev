import { createContext, useContext } from 'react'
import en from '@/data/locales/en.json'
import ja from '@/data/locales/ja.json'
import type { Locale, LocaleMessages } from '@/types'

export const STORAGE_KEY = 'jack-mason-dev:locale'

export const MESSAGES: Record<Locale, LocaleMessages> = {
  en,
  ja,
}

export const AVAILABLE_LOCALES: readonly Locale[] = ['en', 'ja'] as const

export const LOCALE_LABELS: Record<Locale, string> = {
  en: '🇬🇧 English',
  ja: '🇯🇵 日本語',
}

export interface I18nContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  messages: LocaleMessages
  availableLocales: readonly Locale[]
}

export const I18nContext = createContext<I18nContextValue | null>(null)

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext)
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider')
  }
  return ctx
}
