import { useState } from 'react'
import type { ProjectItem } from '../data/portfolio'
import {
  AppleIcon,
  ArrowUpRightIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PlayStoreIcon,
  SmartphoneIcon,
} from './Icons'

type DeviceTab = 'overview' | 'features' | 'stack'

const deviceTabs: ReadonlyArray<{ id: DeviceTab; label: string }> = [
  { id: 'overview', label: 'Overview' },
  { id: 'features', label: 'Features' },
  { id: 'stack', label: 'Stack' },
]

interface MobileProjectPreviewProps {
  project: ProjectItem
  currentIndex: number
  totalCount: number
  onPrev: () => void
  onNext: () => void
  onSelectIndex: (index: number) => void
}

export function MobileProjectPreview({
  project,
  currentIndex,
  totalCount,
  onPrev,
  onNext,
  onSelectIndex,
}: MobileProjectPreviewProps) {
  const [activeTab, setActiveTab] = useState<DeviceTab>('overview')
  const activeTabIndex = deviceTabs.findIndex((tab) => tab.id === activeTab)

  return (
    <aside className="phone-stage" aria-label={`Interactive mobile preview for ${project.title}`}>
      <div className="phone-device">
        <div className="phone-bezel">
          {/* Status bar & Dynamic Island */}
          <div className="phone-status-bar">
            <span className="phone-time">9:41</span>
            <div className="phone-island" aria-hidden="true">
              <span className="phone-camera" />
            </div>
            <div className="phone-status-icons" aria-hidden="true">
              <span className="signal-bars">
                <i />
                <i />
                <i />
              </span>
              <span className="battery-icon">
                <i />
              </span>
            </div>
          </div>

          {/* Animated App Screen */}
          <div key={project.id} className="phone-screen-body">
            <div className="phone-app-banner">
              <div className="phone-app-icon" aria-hidden="true">
                <SmartphoneIcon />
              </div>
              <div className="phone-app-heading">
                <span className="phone-app-company">{project.company}</span>
                <h3 className="phone-app-title">{project.title}</h3>
                <span className="phone-app-role">{project.role}</span>
              </div>
            </div>

            <div className="phone-platform-row">
              {project.platforms.map((platform) => (
                <span key={platform} className="phone-platform-chip">
                  {platform} Build
                </span>
              ))}
              <span className="phone-flutter-badge">Flutter</span>
            </div>

            {/* Segmented Tab Switcher */}
            <div className="phone-segmented" role="tablist" aria-label="App details view">
              <span
                className="phone-segmented-thumb"
                style={{ transform: `translateX(${activeTabIndex * 100}%)` }}
                aria-hidden="true"
              />
              {deviceTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`phone-segmented-btn ${activeTab === tab.id ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content Panel */}
            <div key={activeTab} className="phone-tab-panel" role="tabpanel">
              {activeTab === 'overview' && (
                <div className="phone-overview">
                  <p className="phone-summary-text">{project.summary}</p>
                  <div className="phone-store-actions">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="phone-store-btn"
                      >
                        {link.platform === 'ios' ? <AppleIcon /> : <PlayStoreIcon />}
                        <span>Open on {link.label}</span>
                        <ArrowUpRightIcon />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'features' && (
                <ul className="phone-features-list">
                  {project.highlights.map((item, idx) => (
                    <li
                      key={item}
                      className="phone-feature-item"
                      style={{ animationDelay: `${idx * 65}ms` }}
                    >
                      <span className="phone-feature-check" aria-hidden="true">
                        <CheckIcon />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === 'stack' && (
                <div className="phone-stack-grid">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={tag}
                      className="phone-stack-chip"
                      style={{ animationDelay: `${idx * 55}ms` }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Mobile App Switcher Footer */}
          <div className="phone-dock">
            <div className="phone-pager">
              <button
                type="button"
                className="phone-pager-btn"
                onClick={onPrev}
                disabled={totalCount <= 1}
                aria-label="Previous project"
              >
                <ChevronLeftIcon />
              </button>

              <div className="phone-dots" role="tablist" aria-label="Select project slide">
                {Array.from({ length: totalCount }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Preview project ${idx + 1}`}
                    aria-selected={idx === currentIndex}
                    className={`phone-dot ${idx === currentIndex ? 'is-active' : ''}`}
                    onClick={() => onSelectIndex(idx)}
                  />
                ))}
              </div>

              <button
                type="button"
                className="phone-pager-btn"
                onClick={onNext}
                disabled={totalCount <= 1}
                aria-label="Next project"
              >
                <ChevronRightIcon />
              </button>
            </div>

            <div className="phone-home-indicator" aria-hidden="true" />
          </div>
        </div>
      </div>
    </aside>
  )
}
