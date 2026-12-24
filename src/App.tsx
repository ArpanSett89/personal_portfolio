import { portfolioData } from './data/portfolio'
import { useCopyEmail } from './hooks/useCopyEmail'
import { useTheme } from './hooks/useTheme'
import { Navbar, type NavItem } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { ProjectsSection } from './components/ProjectsSection'
import { ExperienceSection } from './components/ExperienceSection'
import { EducationSection } from './components/EducationSection'
import { SkillsSection } from './components/SkillsSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { DesignerCursor } from './components/DesignerCursor'
import './App.css'

const navItems: readonly NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

function App() {
  const { personal, metrics, projects, experience, skills, education, languages } = portfolioData
  const { copied, copyEmail } = useCopyEmail(personal.email)
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="site-shell">
      <DesignerCursor />
      <Navbar
        name={personal.name}
        initials={personal.initials}
        handle={personal.handle}
        specialization={personal.specialization}
        navItems={navItems}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main>
        <HeroSection
          name={personal.name}
          role={personal.role}
          specialization={personal.specialization}
          location={personal.location}
          availability={personal.availability}
          summary={personal.summary}
          email={personal.email}
          linkedin={personal.linkedin}
          metrics={metrics}
          copiedEmail={copied}
          onCopyEmail={copyEmail}
        />

        <ProjectsSection projects={projects} />

        <ExperienceSection experience={experience} />

        <EducationSection education={education} languages={languages} />

        <SkillsSection skills={skills} />

        <ContactSection
          email={personal.email}
          phone={personal.phone}
          location={personal.location}
          linkedin={personal.linkedin}
          copiedEmail={copied}
          onCopyEmail={copyEmail}
        />
      </main>

      <Footer
        name={personal.name}
        linkedin={personal.linkedin}
        email={personal.email}
      />
    </div>
  )
}

export default App
