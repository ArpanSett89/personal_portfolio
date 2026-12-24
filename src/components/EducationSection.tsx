import type { EducationItem, LanguageItem } from '../data/portfolio'
import { GraduationCapIcon, MapPinIcon } from './Icons'

interface EducationSectionProps {
  education: EducationItem
  languages: readonly LanguageItem[]
}

export function EducationSection({ education, languages }: EducationSectionProps) {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">04 / Education &amp; Languages</span>
          <h2 className="section-title">Academic Background</h2>
          <p className="section-subtitle">
            Computer Science foundation and communication proficiency supporting collaborative
            product engineering.
          </p>
        </div>

        <div className="education-grid">
          <article className="education-card">
            <div className="education-card-top">
              <div className="education-icon-wrap" aria-hidden="true">
                <GraduationCapIcon />
              </div>
              <span className="education-badge">Honours Degree</span>
            </div>

            <h3 className="education-degree">{education.degree}</h3>
            <p className="education-school">{education.institution}</p>

            <div className="education-meta-row">
              <span className="education-meta-pill">{education.period}</span>
              <span className="education-meta-pill">
                <MapPinIcon />
                <span>{education.location}</span>
              </span>
            </div>
          </article>

          <article className="languages-card">
            <div className="languages-card-head">
              <div>
                <span className="education-kicker">Communication</span>
                <h3 className="languages-card-title">Languages</h3>
              </div>
              <span className="languages-count-pill">{languages.length} Spoken</span>
            </div>

            <div className="languages-grid">
              {languages.map((lang) => (
                <div key={lang.name} className="language-tile">
                  <div className="language-tile-top">
                    <span className="language-name">{lang.name}</span>
                    <span className="language-dot" aria-hidden="true" />
                  </div>
                  <p className="language-level">{lang.proficiency}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
