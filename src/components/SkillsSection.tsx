import type { SkillGroup } from '../data/portfolio'

interface SkillsSectionProps {
  skills: readonly SkillGroup[]
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">04 / Skills &amp; Tech Stack</span>
          <h2 className="section-title">Engineering Toolkit</h2>
          <p className="section-subtitle">
            Technologies, architectural patterns, and release workflows used to build reliable
            cross-platform software.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((group) => (
            <div key={group.id} className="skill-card">
              <h3 className="skill-card-title">{group.title}</h3>
              <p className="skill-card-subtitle">{group.subtitle}</p>
              <div className="skill-pills">
                {group.items.map((skill) => (
                  <span key={skill} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
