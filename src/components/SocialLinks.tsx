import { IconGithub, IconInstagram, IconLinkedin } from '@/components/Icons'
import { useI18n } from '@/i18n/context'

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    label: 'GitHub profile',
    href: import.meta.env.VITE_GITHUB_URL || 'https://github.com/mrsideshowjack',
    Icon: IconGithub,
  },
  {
    name: 'Instagram',
    label: 'Instagram profile',
    href: import.meta.env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/mrsideshowjack/',
    Icon: IconInstagram,
  },
  {
    name: 'LinkedIn',
    label: 'LinkedIn profile',
    href: import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/in/jack-mason-developer/',
    Icon: IconLinkedin,
  },
] as const

export function SocialLinks() {
  const { messages } = useI18n()

  return (
    <nav className="social-links" aria-label={messages.social.navLabel}>
      {SOCIAL_LINKS.map(({ name, label, href, Icon }) => (
        <a
          key={name}
          className="social-link"
          aria-label={label}
          title={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon className="social-icon-img" />
        </a>
      ))}
    </nav>
  )
}
