import { useEffect, useState, type CSSProperties } from 'react'
import type { ProjectItem } from '../data/portfolio'
import {
  AndroidIcon,
  AppleIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  ExpandIcon,
  SmartphoneIcon,
} from './Icons'

export type DeviceOS = 'ios' | 'android'

interface MobileProjectPreviewProps {
  project: ProjectItem
  deviceOS: DeviceOS
  currentIndex: number
  totalCount: number
  onPrev: () => void
  onNext: () => void
  onSelectIndex: (index: number) => void
}

export function MobileProjectPreview({
  project,
  deviceOS,
  currentIndex,
  totalCount,
  onPrev,
  onNext,
  onSelectIndex,
}: MobileProjectPreviewProps) {
  const [lightboxProjectId, setLightboxProjectId] = useState<string | null>(null)
  const isAndroid = deviceOS === 'android'
  const previewImage = project.preview.previewImage
  const isLightboxOpen = Boolean(previewImage && lightboxProjectId === project.id)
  const currentStep = String(currentIndex + 1).padStart(2, '0')
  const totalSteps = String(totalCount).padStart(2, '0')

  useEffect(() => {
    if (!isLightboxOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxProjectId(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isLightboxOpen])

  const themeStyle = {
    '--app-accent': project.preview.accent,
    '--app-glow': project.preview.accentGlow,
  } as CSSProperties

  return (
    <aside
      className="phone-stage"
      style={themeStyle}
      aria-label={`Interactive ${isAndroid ? 'Android' : 'iOS'} preview for ${project.title}`}
    >
      <div className="phone-stage-bar">
        <span className="phone-stage-os">
          {isAndroid ? <AndroidIcon /> : <AppleIcon />}
          <span>{isAndroid ? 'Android Preview' : 'iOS Preview'}</span>
        </span>
        <span className="phone-stage-counter">
          {currentStep} / {totalSteps}
        </span>
      </div>

      <div className={`phone-device ${isAndroid ? 'is-android' : 'is-ios'}`}>
        {/* Side Hardware Buttons */}
        <span className="phone-hw-btn phone-hw-left-1" aria-hidden="true" />
        <span className="phone-hw-btn phone-hw-left-2" aria-hidden="true" />
        <span className="phone-hw-btn phone-hw-right" aria-hidden="true" />

        <div className={`phone-bezel ${previewImage ? 'is-gallery-mode' : ''}`}>
          {/* OS-Specific Status Bar */}
          <div
            className={`phone-status-bar ${isAndroid ? 'is-android' : 'is-ios'} ${previewImage ? 'is-gallery-overlay' : ''}`}
          >
            <div className="phone-status-left">
              <span className="phone-time">{isAndroid ? '12:30' : '9:41'}</span>
              {isAndroid && <span className="android-notif-dot" aria-hidden="true" />}
            </div>

            {isAndroid ? (
              <div className="phone-punch-hole" aria-hidden="true">
                <span className="phone-camera" />
              </div>
            ) : (
              <div className="phone-island" aria-hidden="true">
                <span className="phone-camera" />
              </div>
            )}

            <div className="phone-status-icons" aria-hidden="true">
              {isAndroid && <span className="android-network-tag">5G</span>}
              <span className="signal-bars">
                <i />
                <i />
                <i />
              </span>
              {isAndroid ? (
                <span className="android-battery-icon">
                  <i />
                </span>
              ) : (
                <span className="battery-icon">
                  <i />
                </span>
              )}
            </div>
          </div>

          {/* Image-Only App Preview Body */}
          <div
            key={`${project.id}-${deviceOS}`}
            className={`phone-screen-body phone-preview-only ${previewImage ? 'is-full-bleed' : ''}`}
          >
            {previewImage ? (
              <button
                type="button"
                className="phone-preview-media phone-preview-media-full"
                onClick={() => setLightboxProjectId(project.id)}
                aria-label={`Expand ${project.title} app preview`}
                data-cursor="Zoom"
              >
                <img
                  src={previewImage}
                  alt=""
                  aria-hidden="true"
                  className="phone-preview-backdrop"
                />
                <img
                  src={previewImage}
                  alt={`${project.title} mobile application preview`}
                  className="phone-preview-img"
                />
                <span className="phone-preview-expand-btn" aria-hidden="true">
                  <ExpandIcon />
                </span>
              </button>
            ) : (
              <div className="phone-preview-empty">
                <span className="phone-preview-empty-icon" aria-hidden="true">
                  <SmartphoneIcon />
                </span>
                <span className="phone-preview-empty-title">{project.title}</span>
                <span className="phone-preview-empty-note">Preview image coming soon</span>
              </div>
            )}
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

            {isAndroid ? (
              <div className="phone-android-nav" aria-hidden="true">
                <span className="android-nav-back" />
                <span className="android-nav-home" />
                <span className="android-nav-recents" />
              </div>
            ) : (
              <div className="phone-home-indicator" aria-hidden="true" />
            )}
          </div>
        </div>
      </div>

      {isLightboxOpen && previewImage && (
        <div
          className="preview-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} full preview`}
          onClick={() => setLightboxProjectId(null)}
        >
          <div
            className="preview-lightbox-card"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="preview-lightbox-header">
              <span className="preview-lightbox-title">{project.title}</span>
              <button
                type="button"
                className="preview-lightbox-close"
                onClick={() => setLightboxProjectId(null)}
                aria-label="Close preview"
              >
                <CloseIcon />
              </button>
            </div>
            <img
              src={previewImage}
              alt={`${project.title} full application showcase`}
              className="preview-lightbox-img"
            />
          </div>
        </div>
      )}
    </aside>
  )
}
