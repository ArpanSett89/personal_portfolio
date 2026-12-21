import { useState } from 'react'
import type { EducationItem, ExperienceItem, LanguageItem } from '../data/portfolio'
import { CheckIcon, GraduationCapIcon } from './Icons'

interface ExperienceSectionProps {
  experience: readonly ExperienceItem[]
  education: EducationItem
  languages: readonly LanguageItem[]
}

export function ExperienceSection({
  experience,
  education,
  languages,
}: ExperienceSectionProps) {
  // Show career progression chronologically from Step 01 -> latest role
  const steps = [...experience]
  const [activeStepIndex, setActiveStepIndex] = useState(Math.max(0, steps.length - 1))


  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">03 / Experience &amp; Education</span>
          <h2 className="section-title">Career Journey</h2>
          <p className="section-subtitle">
            Step-by-step progression across 3+ years of Flutter engineering — from foundational
            enterprise healthcare teams to solo end-to-end app ownership.
          </p>
        </div>

        <div className="experience-layout">
          <div className="stepper-panel">
            {/* Interactive Horizontal Step Selector */}
            <div className="stepper-bar" role="tablist" aria-label="Career steps">


              {steps.map((job, index) => {
                const isActive = index === activeStepIndex
                const isCompleted = index < activeStepIndex || !job.current

                return (
                  <button
                    key={job.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`stepper-tab ${isActive ? 'is-active' : ''} ${isCompleted ? 'is-completed' : ''
                      }`}
                    onClick={() => setActiveStepIndex(index)}
                  >
                    <span className="stepper-tab-badge">
                      {job.current ? (
                        <span className="stepper-tab-dot" aria-hidden="true" />
                      ) : (
                        <CheckIcon />
                      )}
                    </span>
                    <span className="stepper-tab-company">{job.company}</span>
                    <span className="stepper-tab-period">{job.period}</span>
                  </button>
                )
              })}
            </div>

            {/* Connected Vertical Step-by-Step Timeline */}
            <div className="stepper-list">
              {steps.map((job, index) => {
                const isActive = index === activeStepIndex
                const stepNumber = String(steps.length - index).padStart(2, '0')
                return (
                  <div
                    key={job.id}
                    className={`stepper-row ${isActive ? 'is-active' : ''} ${job.current ? 'is-current' : 'is-completed'
                      }`}
                  >
                    <div className="stepper-rail" aria-hidden="true">
                      <span className="stepper-node">
                        {job.current ? (
                          <span className="stepper-node-pulse" />
                        ) : (
                          <CheckIcon />
                        )}
                      </span>
                      {index < steps.length - 1 && <span className="stepper-connector" />}
                    </div>

                    <article
                      className="stepper-card"
                      onClick={() => setActiveStepIndex(index)}
                    >
                      <div className="stepper-card-top">
                        <div>
                          <div className="stepper-eyebrow-row">
                            <span className="stepper-step-pill">STEP {stepNumber}</span>
                            {job.current && (
                              <span className="current-badge">Current Role</span>
                            )}
                          </div>
                          <h3 className="timeline-role">{job.role}</h3>
                          <p className="timeline-company">{job.company}</p>
                        </div>

                        <div className="timeline-meta">
                          <span className="timeline-period">{job.period}</span>
                          <span className="timeline-location">{job.location}</span>
                        </div>
                      </div>

                      <ol className="stepper-milestones">
                        {job.highlights.map((highlight, hIdx) => (
                          <li key={highlight} className="stepper-milestone-item">
                            <span className="milestone-index">0{hIdx + 1}</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ol>

                      <div className="timeline-tech">
                        {job.tech.map((item) => (
                          <span key={item} className="tag">
                            {item}
                          </span>
                        ))}
                      </div>
                    </article>
                  </div>
                )
              })}
            </div>
          </div>

          <aside className="aside-stack">
            <div className="aside-card">
              <div className="aside-card-header">
                <span className="aside-icon-wrap">
                  <GraduationCapIcon />
                </span>
                <h3>Education</h3>
              </div>
              <p className="edu-degree">{education.degree}</p>
              <p className="edu-school">{education.institution}</p>
              <p className="edu-meta">
                {education.period} · {education.location}
              </p>
            </div>

            <div className="aside-card">
              <div className="aside-card-header">
                <h3>Languages</h3>
              </div>
              <div className="languages-list">
                {languages.map((lang) => (
                  <div key={lang.name} className="language-item">
                    <div className="language-name">{lang.name}</div>
                    <div className="language-level">{lang.proficiency}</div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
