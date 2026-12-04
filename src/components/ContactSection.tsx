import { useState, type FormEvent } from 'react'
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from './Icons'

interface ContactSectionProps {
  email: string
  phone: string
  location: string
  linkedin: string
  copiedEmail: boolean
  onCopyEmail: () => void
}

export function ContactSection({
  email,
  phone,
  location,
  linkedin,
  copiedEmail,
  onCopyEmail,
}: ContactSectionProps) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [formSubmitted, setFormSubmitted] = useState(false)

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name || 'Visitor'}`)
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
    setFormSubmitted(true)
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">05 / Contact</span>
          <h2 className="section-title">Let&apos;s Work Together</h2>
          <p className="section-subtitle">
            Looking for a Software Engineer or Flutter Developer? Reach out directly via email,
            phone, or LinkedIn.
          </p>
        </div>

        <div className="tablet-stage">
          <div className="tablet-device">
            <div className="tablet-bezel-camera" aria-hidden="true">
              <span className="tablet-camera-lens" />
            </div>

            <div className="tablet-bezel">
              {/* Tablet OS Status Bar */}
              <div className="tablet-status-bar">
                <div className="tablet-status-left">
                  <span className="phone-time">9:41</span>
                  <span className="tablet-status-app">Connect.app</span>
                </div>
                <div className="phone-status-icons" aria-hidden="true">
                  <span className="tablet-online-chip">
                    <i />
                    <span>Open to work</span>
                  </span>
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

              {/* Tablet Split-View Workspace */}
              <div className="tablet-workspace">
                <div className="tablet-sidebar">
                  <div className="tablet-pane-header">
                    <span className="tablet-pane-eyebrow">Direct Channels</span>
                    <h3 className="tablet-pane-title">Contact Details</h3>
                  </div>

                  <div className="contact-list">
                    <div className="contact-row">
                      <div className="contact-row-main">
                        <span className="contact-row-icon">
                          <MailIcon />
                        </span>
                        <div className="contact-row-text">
                          <div className="contact-row-label">Email</div>
                          <a href={`mailto:${email}`} className="contact-row-value">
                            {email}
                          </a>
                        </div>
                      </div>
                      <button type="button" className="copy-mini-btn" onClick={onCopyEmail}>
                        {copiedEmail ? <CheckIcon /> : <CopyIcon />}
                        <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>

                    <div className="contact-row">
                      <div className="contact-row-main">
                        <span className="contact-row-icon">
                          <PhoneIcon />
                        </span>
                        <div className="contact-row-text">
                          <div className="contact-row-label">Phone</div>
                          <a
                            href={`tel:${phone.replace(/\s+/g, '')}`}
                            className="contact-row-value"
                          >
                            {phone}
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="contact-row">
                      <div className="contact-row-main">
                        <span className="contact-row-icon">
                          <MapPinIcon />
                        </span>
                        <div className="contact-row-text">
                          <div className="contact-row-label">Location</div>
                          <span className="contact-row-value">{location}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="social-row">
                    <a
                      href={linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary btn-sm tablet-linkedin-btn"
                    >
                      <LinkedInIcon />
                      <span>Connect on LinkedIn</span>
                      <ArrowUpRightIcon />
                    </a>
                  </div>
                </div>

                <form className="tablet-composer" onSubmit={handleContactSubmit}>
                  <div className="tablet-composer-toolbar">
                    <div className="tablet-composer-heading">
                      <span className="tablet-pane-eyebrow">Compose</span>
                      <h3 className="tablet-pane-title">New Inquiry</h3>
                    </div>
                    <span className="tablet-recipient-pill">To: {email}</span>
                  </div>

                  <div className="form-grid">
                    <div className="field">
                      <label htmlFor="contact-name">Your Name</label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Jane Doe"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value })
                          if (formSubmitted) setFormSubmitted(false)
                        }}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="contact-email">Your Email</label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="jane@company.com"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value })
                          if (formSubmitted) setFormSubmitted(false)
                        }}
                      />
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      placeholder="Tell me about the role or project..."
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value })
                        if (formSubmitted) setFormSubmitted(false)
                      }}
                    />
                  </div>

                  <div className="tablet-composer-footer">
                    <button type="submit" className="btn btn-primary">
                      <MailIcon />
                      <span>Open Email Draft</span>
                    </button>
                  </div>

                  {formSubmitted && (
                    <p className="form-feedback" role="status">
                      Email draft prepared for {email}. If your mail app didn&apos;t open,
                      you can copy the email address on the left.
                    </p>
                  )}
                </form>
              </div>

              <div className="tablet-dock" aria-hidden="true">
                <div className="tablet-home-indicator" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
