import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  LinkedInIcon,
  MailIcon,
} from './Icons'

interface MetricItem {
  value: string
  label: string
}

interface HeroSectionProps {
  name: string
  role: string
  specialization: string
  location: string
  availability: string
  summary: string
  email: string
  linkedin: string
  metrics: readonly MetricItem[]
  copiedEmail: boolean
  onCopyEmail: () => void
}

export function HeroSection({
  name,
  role,
  specialization,
  location,
  availability,
  summary,
  email,
  linkedin,
  metrics,
  copiedEmail,
  onCopyEmail,
}: HeroSectionProps) {
  return (
    <section id="about" className="hero-section">
      <div className="hero-backdrop" aria-hidden="true">
        <div className="hero-grid-bg" />
        <div className="hero-ambient-glow" />
      </div>

      <div className="container hero-content">
        <div className="status-pill hero-reveal" style={{ animationDelay: '80ms' }}>
          <span className="status-dot" aria-hidden="true" />
          <span>
            {availability} · {location}
          </span>
        </div>

        <h1 className="hero-title hero-reveal" style={{ animationDelay: '160ms' }}>
          {name}
        </h1>
        <p className="hero-role hero-reveal" style={{ animationDelay: '240ms' }}>
          {role} — {specialization}
        </p>
        <p className="hero-summary hero-reveal" style={{ animationDelay: '320ms' }}>
          {summary}
        </p>

        <div className="hero-cta-row hero-reveal" style={{ animationDelay: '400ms' }}>
          <a href="#projects" className="btn btn-primary hero-primary-cta">
            <span>View Projects</span>
            <ArrowUpRightIcon className="hero-cta-arrow" />
          </a>
          <a href="#contact" className="btn btn-secondary">
            <MailIcon />
            <span>Contact Me</span>
          </a>
          <button type="button" className="btn btn-ghost" onClick={onCopyEmail}>
            {copiedEmail ? <CheckIcon /> : <CopyIcon />}
            <span>{copiedEmail ? 'Email copied' : email}</span>
          </button>
          <a
            href={linkedin}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost"
          >
            <LinkedInIcon />
            <span>LinkedIn</span>
          </a>
        </div>

        <div className="metrics-grid">
          {metrics.map((metric, index) => (
            <div
              key={metric.label}
              className="metric-card hero-reveal"
              style={{ animationDelay: `${480 + index * 70}ms` }}
            >
              <div className="metric-value">{metric.value}</div>
              <div className="metric-label">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
