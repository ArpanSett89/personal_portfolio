import type { ProjectItem } from '../data/portfolio'
import { AppleIcon, ArrowUpRightIcon, PlayStoreIcon } from './Icons'

interface ProjectCardProps {
  project: ProjectItem
  index: number
  isSelected: boolean
  onSelect: () => void
}

export function ProjectCard({
  project,
  index,
  isSelected,
  onSelect,
}: ProjectCardProps) {
  return (
    <article
      className={`project-card ${isSelected ? 'is-selected' : ''}`}
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <button
        type="button"
        className="project-card-trigger"
        onClick={onSelect}
        aria-pressed={isSelected}
      >
        <div className="project-meta">
          <span className="project-company">{project.company}</span>
          <div className="platform-badges">
            {isSelected && (
              <span className="previewing-pill">
                <span className="previewing-bars" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span>Previewing</span>
              </span>
            )}
            {project.platforms.map((platform) => (
              <span key={platform} className="platform-pill">
                {platform}
              </span>
            ))}
          </div>
        </div>

        <div className="project-header-row">
          <h3 className="project-title">{project.title}</h3>
          <span className="project-role">{project.role}</span>
        </div>

        <p className="project-summary">{project.summary}</p>

        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </button>

      <div className="project-links">
        {project.links.map((link) => (
          <a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noreferrer"
            className="store-link"
          >
            {link.platform === 'ios' ? <AppleIcon /> : <PlayStoreIcon />}
            <span>{link.label}</span>
            <ArrowUpRightIcon />
          </a>
        ))}
      </div>
    </article>
  )
}
