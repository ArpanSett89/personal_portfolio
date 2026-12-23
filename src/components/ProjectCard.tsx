import type { CSSProperties } from 'react'
import type { ProjectItem } from '../data/portfolio'
import {
  AppleIcon,
  ArrowUpRightIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PlayStoreIcon,
} from './Icons'

interface ProjectCardProps {
  project: ProjectItem
  currentIndex: number
  totalCount: number
  onPrev: () => void
  onNext: () => void
}

export function ProjectCard({
  project,
  currentIndex,
  totalCount,
  onPrev,
  onNext,
}: ProjectCardProps) {
  const cardStyle = {
    '--app-accent': project.preview.accent,
    '--app-glow': project.preview.accentGlow,
  } as CSSProperties

  const stepLabel = `${String(currentIndex + 1).padStart(2, '0')} / ${String(totalCount).padStart(2, '0')}`

  return (
    <article
      key={project.id}
      className="spotlight-card"
      style={cardStyle}
      aria-live="polite"
    >
      {/* Top Header & Badges */}
      <div className="spotlight-header">
        <div className="spotlight-meta-left">
          <span className="spotlight-index-pill">{stepLabel}</span>
          <span className="project-category-chip">{project.preview.category}</span>
          <span className="project-company">{project.company}</span>
        </div>

        <div className="platform-badges">
          <span className="previewing-pill">
            <span className="previewing-bars" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span>Live Preview</span>
          </span>
          {project.platforms.map((platform) => (
            <span key={platform} className="platform-pill">
              {platform}
            </span>
          ))}
        </div>
      </div>

      {/* Title, Role & Tagline */}
      <div className="spotlight-hero">
        <div className="spotlight-title-row">
          <h3 className="spotlight-title">{project.title}</h3>
          <span className="spotlight-role-pill">{project.role}</span>
        </div>
        <p className="spotlight-tagline">{project.preview.tagline}</p>
        <p className="spotlight-summary">{project.summary}</p>
      </div>

      {/* Metrics Strip */}
      <div className="spotlight-metrics-row">
        {project.preview.metrics.map((metric) => (
          <div key={metric.label} className="spotlight-metric-tile">
            <span className="spotlight-metric-value">{metric.value}</span>
            <span className="spotlight-metric-label">{metric.label}</span>
          </div>
        ))}
        <div className="spotlight-metric-tile">
          <span className="spotlight-metric-value">{project.preview.screenStatus}</span>
          <span className="spotlight-metric-label">Release Status</span>
        </div>
      </div>

      {/* Key Features & Engineering Highlights */}
      <div className="spotlight-bento-grid">
        <div className="spotlight-panel">
          <span className="spotlight-panel-kicker">Key App Features</span>
          <ul className="spotlight-feature-list">
            {project.preview.keyFeatures.map((feature) => (
              <li key={feature} className="spotlight-feature-item">
                <span className="spotlight-feature-check" aria-hidden="true">
                  <CheckIcon />
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="spotlight-panel">
          <span className="spotlight-panel-kicker">Engineering Impact</span>
          <ol className="spotlight-impact-list">
            {project.highlights.map((highlight, idx) => (
              <li key={highlight} className="spotlight-impact-item">
                <span className="milestone-index">0{idx + 1}</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="spotlight-stack-row">
        {project.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>

      {/* Action Footer */}
      <div className="spotlight-footer">
        <div className="spotlight-store-links">
          {project.links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="store-link spotlight-store-btn"
              data-cursor="Open"
            >
              {link.platform === 'ios' ? <AppleIcon /> : <PlayStoreIcon />}
              <span>{link.label}</span>
              <ArrowUpRightIcon />
            </a>
          ))}
        </div>

        {totalCount > 1 && (
          <div className="spotlight-nav-group" aria-label="Browse projects">
            <button
              type="button"
              className="spotlight-nav-btn"
              onClick={onPrev}
              aria-label="Previous project"
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              className="spotlight-nav-btn"
              onClick={onNext}
              aria-label="Next project"
            >
              <ChevronRightIcon />
            </button>
          </div>
        )}
      </div>
    </article>
  )
}
