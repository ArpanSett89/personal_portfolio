interface FooterProps {
  name: string
  linkedin: string
  email: string
}

export function Footer({ name, linkedin, email }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} {name} · Built with React &amp; TypeScript
        </span>
        <div className="footer-links">
          <a href="#about">Top</a>
          <a href={linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${email}`}>Email</a>
        </div>
      </div>
    </footer>
  )
}
