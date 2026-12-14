import type { ReactNode } from 'react'
import { useI18n } from '@/i18n/context'

const LINK_REGEX = /<a\s+href=['"]([^'"]+)['"]\s*>(.*?)<\/a>/g

function renderRichParagraph(text: string): ReactNode[] {
  const nodes: ReactNode[] = []
  let lastIndex = 0
  let match: RegExpExecArray | null

  LINK_REGEX.lastIndex = 0
  while ((match = LINK_REGEX.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index))
    }

    const [, href, label] = match
    nodes.push(
      <a key={`${href}-${match.index}`} href={href} target="_blank" rel="noopener noreferrer">
        {label.trim()}
      </a>,
    )

    lastIndex = match.index + match[0].length
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex))
  }

  return nodes
}

export function About() {
  const { messages } = useI18n()
  const paragraphs = messages.about.main.split(/<br\s*\/?>\s*<br\s*\/?>/i)

  return (
    <section id="about" className="about content-section">
      <h2 className="section-heading">
        <span className="heading-tag" aria-hidden="true">
          h2.
        </span>{' '}
        {messages.about.title}
      </h2>

      <div className="about-bio">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{renderRichParagraph(paragraph)}</p>
        ))}
      </div>

      <p className="about-tech-intro">{messages.about.tech}</p>

      <ul className="skills-list">
        {messages.about.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  )
}
