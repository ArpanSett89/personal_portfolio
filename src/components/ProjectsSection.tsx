import { useState } from 'react'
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

  const handleDeviceOSChange = (os: DeviceOS) => {
    setPreferredOS(os)
    if (platformFilter !== 'All') {
      const targetFilter: PlatformFilter = os === 'ios' ? 'iOS' : 'Android'
      handleFilterChange(targetFilter)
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
              Select any project card to preview the app&apos;s look and feel inside the
              mobile frame alongside its description and key features.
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

        <div className="projects-showcase">
          <div key={platformFilter} className="projects-list">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                isSelected={activeProject?.id === project.id}
                onSelect={() => setSelectedId(project.id)}
              />
            ))}
          </div>

          {activeProject && (
            <MobileProjectPreview
              project={activeProject}
              deviceOS={resolvedOS}
              onChangeDeviceOS={handleDeviceOSChange}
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
