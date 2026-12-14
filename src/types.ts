export type Locale = 'en' | 'ja'

export interface ProjectTranslation {
  title?: string
  date?: string
  description: string
}

export interface LocaleMessages {
  intro: string
  role: string
  hero: {
    waveLabel: string
    scrollToAbout: string
  }
  localeSwitcher: {
    changeLanguage: string
    availableLanguages: string
  }
  social: {
    navLabel: string
  }
  about: {
    title: string
    main: string
    tech: string
    skills: string[]
  }
  projects: {
    title: string
    technologiesLabel: string
    items?: Record<string, ProjectTranslation>
  }
  footer: {
    source: string
  }
  notFound: {
    title: string
    description: string
    goHome: string
  }
}

export interface Project {
  id: number
  title: string
  href: string
  wip: boolean
  date: string
  description: string
  tags: string[]
}
