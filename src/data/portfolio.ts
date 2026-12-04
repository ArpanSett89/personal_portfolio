export interface ProjectLink {
  label: string
  platform: 'ios' | 'android' | 'web' | 'github'
  url: string
}

export interface ProjectItem {
  id: string
  title: string
  role: string
  company: string
  summary: string
  highlights: string[]
  tags: string[]
  platforms: Array<'iOS' | 'Android'>
  links: ProjectLink[]
}

export interface ExperienceItem {
  id: string
  company: string
  role: string
  period: string
  location: string
  current?: boolean
  highlights: string[]
  tech: string[]
}

export interface SkillGroup {
  id: string
  title: string
  subtitle: string
  items: string[]
}

export interface EducationItem {
  institution: string
  degree: string
  period: string
  location: string
}

export interface LanguageItem {
  name: string
  proficiency: string
}

export const portfolioData = {
  personal: {
    name: 'Arpan Sett',
    initials: 'AS',
    handle: 'arpan.dev',
    role: 'Software Engineer',
    specialization: 'Flutter Developer',
    location: 'Kolkata, India',
    availability: 'Open to Software & Flutter Engineering roles',
    email: 'settarpan89@gmail.com',
    phone: '+91 9874379052',
    linkedin: 'https://www.linkedin.com/in/arpan-sett-27351b273',
    // Add your GitHub profile URL here when ready:
    github: '',
    headline: 'Building clean, scalable cross-platform apps for iOS, Android & Web.',
    summary:
      'Flutter Developer with over 3 years of experience in designing, developing, and deploying high-quality cross-platform mobile applications. Skilled in Flutter, Dart, Firebase, and end-to-end deployment processes for both iOS and Android platforms, delivering robust, scalable apps with clean architecture and high code quality.',
  },
  metrics: [
    { value: '3+ yrs', label: 'Flutter & Dart Experience' },
    { value: '4+', label: 'Live Store Applications' },
    { value: 'iOS & Android', label: 'End-to-End Store Releases' },
    { value: 'Bloc · DDD · TDD', label: 'Clean Architecture Focus' },
  ],
  projects: [
    {
      id: 'ezrx-plus',
      title: 'EZRx+',
      role: 'Flutter Developer',
      company: 'CBNITS India Pvt Ltd',
      summary:
        'Enterprise healthcare and pharmaceutical ordering mobile application built for seamless cross-platform performance on iOS and Android.',
      highlights: [
        'Developed key product features alongside the engineering team',
        'Maintained high code quality and continuous feature improvements',
      ],
      tags: ['Flutter', 'Dart', 'Flutter Bloc', 'iOS & Android'],
      platforms: ['iOS', 'Android'],
      links: [
        {
          label: 'App Store',
          platform: 'ios',
          url: 'https://apps.apple.com/in/app/ezrx/id6450109562',
        },
        {
          label: 'Google Play',
          platform: 'android',
          url: 'https://play.google.com/store/apps/details?id=com.zuelligpharma.ezrxplus&pcampaignid=web_share',
        },
      ],
    },
    {
      id: 'ezconsult-malaysia',
      title: 'EZConsult Malaysia',
      role: 'Flutter Developer',
      company: 'CBNITS India Pvt Ltd',
      summary:
        'Telehealth and medical consultation platform serving users across Malaysia, supported independently for ongoing reliability and feature enhancements.',
      highlights: [
        'Owned individual Flutter support, bug fixes, and feature maintenance',
        'Ensured timely delivery and continuous quality improvements',
      ],
      tags: ['Flutter', 'Dart', 'Support & Maintenance', 'Cross-Platform'],
      platforms: ['iOS', 'Android'],
      links: [
        {
          label: 'App Store',
          platform: 'ios',
          url: 'https://apps.apple.com/in/app/ezconsult-malaysia/id1578439485',
        },
        {
          label: 'Google Play',
          platform: 'android',
          url: 'https://play.google.com/store/apps/details?id=my.zuelligpharma.ezconsult&pcampaignid=web_share',
        },
      ],
    },
    {
      id: 'planit-nutrition',
      title: 'PlanIT Nutrition',
      role: 'Flutter Developer',
      company: 'Nextzen Minds',
      summary:
        'Nutrition and wellness mobile application crafted with clean architecture, delivering core user workflows in close collaboration with the product team.',
      highlights: [
        'Implemented key features across the mobile application',
        'Focused on clean architecture, timely releases, and continuous refinement',
      ],
      tags: ['Flutter', 'Dart', 'Firebase', 'Clean Architecture'],
      platforms: ['iOS'],
      // Note: Your CV listed the EZConsult Android URL under PlanIT Nutrition.
      // Add the exact PlanIT Nutrition Play Store link here when available.
      links: [
        {
          label: 'App Store',
          platform: 'ios',
          url: 'https://apps.apple.com/in/app/planit-nutrition/id6740267648',
        },
      ],
    },
    {
      id: 'brainstake',
      title: 'BrainStake',
      role: 'Solo Flutter Developer',
      company: 'Nextzen Minds',
      summary:
        'End-to-end mobile application developed independently from architecture and implementation through store release management.',
      highlights: [
        'Built as the sole Flutter Developer responsible for full app delivery',
        'Managed code quality and App Store / Play Store deployment workflows',
      ],
      tags: ['Flutter', 'Dart', 'Solo Ownership', 'Store Deployment'],
      platforms: ['Android'],
      links: [
        {
          label: 'Google Play',
          platform: 'android',
          url: 'https://play.google.com/store/apps/details?id=com.brainstake.app.prod',
        },
      ],
    },
  ] satisfies ProjectItem[],
  experience: [
    {
      id: 'nextzen-minds',
      company: 'Nextzen Minds',
      role: 'Software Engineer',
      period: 'October 2024 – Present',
      location: 'Kolkata, India',
      current: true,
      highlights: [
        'Contributing as a Flutter Developer to the PlanIT Nutrition application, building key features with the team while maintaining timely delivery and code quality.',
        'Developed PlanIT Web as the sole Flutter Developer, owning delivery, code quality, and App Store & Play Store deployment workflows.',
        'Contributing as a Flutter Developer to the PlanIT Service Provider application, partnering with the team on core features and continuous improvement.',
        'Developed BrainStake as the sole Flutter Developer, overseeing architecture, implementation, and App Store & Play Store releases.',
      ],
      tech: ['Flutter', 'Dart', 'Flutter Web', 'Firebase', 'App Store', 'Play Store'],
    },
    {
      id: 'cbnits',
      company: 'CBNITS India Pvt Ltd',
      role: 'Junior Software Engineer',
      period: 'April 2022 – October 2024',
      location: 'Kolkata, India',
      highlights: [
        'Contributed as a Flutter Developer to the EZRx+ application, collaborating with the team to deliver key features with strong code quality.',
        'Contributed as a Flutter Developer to the EZHealth application, building core workflows and driving continuous improvements.',
        'Provided dedicated individual Flutter engineering support for EZConsult Malaysia, ensuring stability and timely delivery.',
      ],
      tech: ['Flutter', 'Dart', 'Flutter Bloc', 'Git', 'Jira'],
    },
  ] satisfies ExperienceItem[],
  skills: [
    {
      id: 'languages-frameworks',
      title: 'Languages & Frameworks',
      subtitle: 'Core mobile & web stack',
      items: ['Flutter SDK (3+ yrs)', 'Dart', 'Flutter Web'],
    },
    {
      id: 'architecture',
      title: 'Architecture & Patterns',
      subtitle: 'Maintainable, testable codebases',
      items: ['Flutter Bloc', 'Domain-Driven Design (DDD)', 'Test-Driven Development (TDD)', 'Flutter Flavors'],
    },
    {
      id: 'tools-platforms',
      title: 'Tools & Platforms',
      subtitle: 'Cloud, CI/CD & daily tooling',
      items: [
        'Firebase',
        'Azure',
        'Git & GitHub',
        'Jira',
        'FVM',
        'Android Studio',
        'Xcode',
        'VS Code',
      ],
    },
    {
      id: 'collaboration',
      title: 'Engineering Practices',
      subtitle: 'Teamwork & delivery',
      items: [
        'Team Collaboration',
        'Code Reviews',
        'Client Communication',
        'App Store & Play Store Deployment',
      ],
    },
  ] satisfies SkillGroup[],
  education: {
    institution: 'Narasinha Dutt College',
    degree: 'Bachelor of Science (Honours) in Computer Science',
    period: 'June 2017 – May 2020',
    location: 'West Bengal, India',
  } satisfies EducationItem,
  languages: [
    { name: 'English', proficiency: 'Fluent in Reading, Writing, and Speaking' },
    { name: 'Bengali', proficiency: 'Native proficiency in Reading, Writing, and Speaking' },
  ] satisfies LanguageItem[],
}
