import { useMemo } from 'react'
import { IconExternalLink } from '@/components/Icons'
import projectsData from '@/data/projects.json'
import { useI18n } from '@/i18n/context'
import type { Project } from '@/types'

const PROJECTS: Project[] = projectsData

export function Projects() {
  const { messages } = useI18n()

  const sortedProjects = useMemo(() => [...PROJECTS].sort((a, b) => b.id - a.id), [])

  return (
    <section id="projects" className="projects content-section">
      <h2 className="section-heading">
        <span className="heading-tag" aria-hidden="true">
          h2.
        </span>{' '}
        {messages.projects.title}
      </h2>

      <div className="projects-list">
        {sortedProjects.map((project) => {
          const translated = messages.projects.items?.[String(project.id)]
          const title = translated?.title ?? project.title
          const date = translated?.date ?? project.date
          const description = translated?.description ?? project.description

          return (
            <article key={project.id} className="project">
              <header className="project-header">
                {project.href ? (
                  <a
                    className="project-title-link"
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <h3 className="project-title">
                      <span className="heading-tag" aria-hidden="true">
                        h3.
                      </span>{' '}
                      <span>{title}</span>
                      <IconExternalLink className="project-external-icon" />
                      {project.wip && <span className="project-wip">WIP</span>}
                    </h3>
                  </a>
                ) : (
                  <h3 className="project-title project-title-static">
                    <span className="heading-tag" aria-hidden="true">
                      h3.
                    </span>{' '}
                    <span>{title}</span>
                    {project.wip && <span className="project-wip">WIP</span>}
                  </h3>
                )}
                <span className="project-date">{date}</span>
              </header>

              <p className="project-description">{description}</p>

              <ul className="project-tags" aria-label={messages.projects.technologiesLabel}>
                {project.tags.map((tag) => (
                  <li key={tag} className="project-tag">
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          )
        })}
      </div>
    </section>
  )
}
