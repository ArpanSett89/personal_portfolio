import { useState, type CSSProperties } from 'react'
import type { ProjectItem } from '../data/portfolio'
import { ProjectCard } from './ProjectCard'
import { MobileProjectPreview, type DeviceOS } from './MobileProjectPreview'

type PlatformFilter = 'All' | 'iOS' | 'Android'

const filterOptions: readonly PlatformFilter[] = ['All', 'iOS', 'Android']

interface ProjectsSectionProps {
  projects: readonly ProjectItem[]
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [platformFilter, setPlatformFilter] = useState<PlatformFilter>('All')
  const [selectedId, setSelectedId] = useState<string>(projects[0]?.id ?? '')
  const [preferredOS, setPreferredOS] = useState<DeviceOS>('ios')

  const filteredProjects =
    platformFilter === 'All'
      ? projects
      : projects.filter((project) => project.platforms.includes(platformFilter))

  const activeIndex = Math.max(
    0,
    filteredProjects.findIndex((project) => project.id === selectedId)
  )
  const activeProject = filteredProjects[activeIndex] ?? filteredProjects[0]
  const activeFilterIndex = filterOptions.indexOf(platformFilter)

  const resolvedOS: DeviceOS = (() => {
    if (platformFilter === 'iOS') return 'ios'
    if (platformFilter === 'Android') return 'android'
    if (activeProject && activeProject.platforms.length === 1) {
      return activeProject.platforms[0] === 'Android' ? 'android' : 'ios'
    }
    return preferredOS
  })()

  const handleFilterChange = (filter: PlatformFilter) => {
    setPlatformFilter(filter)
    if (filter === 'iOS') {
      setPreferredOS('ios')
    } else if (filter === 'Android') {
      setPreferredOS('android')
    }
    const nextList =
      filter === 'All'
        ? projects
        : projects.filter((project) => project.platforms.includes(filter))
    if (nextList.length > 0 && !nextList.some((p) => p.id === selectedId)) {
      setSelectedId(nextList[0].id)
    }
  }

  const handlePrev = () => {
    if (filteredProjects.length <= 1) return
    const prevIndex = (activeIndex - 1 + filteredProjects.length) % filteredProjects.length
    setSelectedId(filteredProjects[prevIndex].id)
  }

  const handleNext = () => {
    if (filteredProjects.length <= 1) return
    const nextIndex = (activeIndex + 1) % filteredProjects.length
    setSelectedId(filteredProjects[nextIndex].id)
  }

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="projects-top-bar">
          <div className="section-header">
            <span className="section-eyebrow">02 / Featured Projects</span>
            <h2 className="section-title">Shipped Mobile Applications</h2>
            <p className="section-subtitle">
              Choose an app from the showcase dock to explore its architecture, impact,
              and live mobile gallery preview across iOS and Android.
            </p>
          </div>

          <div
            className="filter-group"
            role="tablist"
            aria-label="Filter projects by platform"
          >
            <span
              className="filter-active-pill"
              style={{ transform: `translateX(${activeFilterIndex * 100}%)` }}
              aria-hidden="true"
            />
            {filterOptions.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={platformFilter === filter}
                className={`filter-btn ${platformFilter === filter ? 'is-active' : ''}`}
                onClick={() => handleFilterChange(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive App Selector Dock */}
        <div
          className="projects-dock"
          role="tablist"
          aria-label="Select a shipped mobile application"
        >
          {filteredProjects.map((project, index) => {
            const isSelected = activeProject?.id === project.id
            const itemStyle = {
              '--app-accent': project.preview.accent,
              '--app-glow': project.preview.accentGlow,
            } as CSSProperties

            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                style={itemStyle}
                data-cursor={isSelected ? 'Active' : 'Preview'}
                className={`project-dock-item ${isSelected ? 'is-selected' : ''}`}
                onClick={() => setSelectedId(project.id)}
              >
                {project.preview.previewImage ? (
                  <img
                    src={project.preview.previewImage}
                    alt=""
                    aria-hidden="true"
                    className="project-dock-thumb"
                  />
                ) : (
                  <span className="project-dock-fallback" aria-hidden="true">
                    0{index + 1}
                  </span>
                )}
                <span className="project-dock-copy">
                  <span className="project-dock-title-row">
                    <span className="project-dock-dot" aria-hidden="true" />
                    <span className="project-dock-title">{project.title}</span>
                  </span>
                  <span className="project-dock-sub">{project.preview.category}</span>
                </span>
              </button>
            )
          })}
        </div>

        {/* Balanced 2-Column Spotlight Showcase */}
        <div className="projects-showcase">
          {activeProject && (
            <ProjectCard
              project={activeProject}
              currentIndex={activeIndex}
              totalCount={filteredProjects.length}
              onPrev={handlePrev}
              onNext={handleNext}
            />
          )}

          {activeProject && (
            <MobileProjectPreview
              project={activeProject}
              deviceOS={resolvedOS}
              currentIndex={activeIndex}
              totalCount={filteredProjects.length}
              onPrev={handlePrev}
              onNext={handleNext}
              onSelectIndex={(idx) => {
                const target = filteredProjects[idx]
                if (target) setSelectedId(target.id)
              }}
            />
          )}
        </div>
      </div>
    </section>
  )
}
