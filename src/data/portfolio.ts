import brainstakeAdminPreviewImg from '../assets/brainstake-admin-preview.jpg'
import brainstakePreviewImg from '../assets/brainstake-preview.jpg'
import ezconsultPreviewImg from '../assets/ezconsult-preview.jpg'
import ezrxPreviewImg from '../assets/ezrx-preview.jpg'
import planitPreviewImg from '../assets/planit-preview.png'
import planitSPPreviewImg from '../assets/planit-sp-preview.png'

export interface ProjectLink {
  label: string
  platform: 'ios' | 'android' | 'web' | 'github'
  url: string
}

export interface ProjectMockupMetric {
  label: string
  value: string
}

export interface ProjectMockupCard {
  title: string
  subtitle: string
  badge: string
}

export interface ProjectPreviewConfig {
  category: string
  tagline: string
  accent: string
  accentGlow: string
  previewImage?: string
  screenTitle: string
  screenStatus: string
  metrics: ProjectMockupMetric[]
  cards: ProjectMockupCard[]
  quickActions: string[]
  keyFeatures: string[]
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
  preview: ProjectPreviewConfig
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
    github: 'https://github.com/ArpanSett89?tab=repositories',
    headline: 'Building clean, scalable cross-platform apps for iOS, Android & Web.',
    summary:
      'Flutter Developer with over 4 years of experience in designing, developing, and deploying high-quality cross-platform mobile applications. Skilled in Flutter, Dart, Firebase, and end-to-end deployment processes for both iOS and Android platforms, delivering robust, scalable apps with clean architecture and high code quality.',
  },
  metrics: [
    { value: '4+ yrs', label: 'Flutter & Dart Experience' },
    { value: '6', label: 'Live Store Applications' },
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
      preview: {
        category: 'Healthcare · B2B Pharma',
        tagline: 'One-stop platform for all your healthcare buying needs · 24/7',
        accent: '#0f766e',
        accentGlow: 'rgba(15, 118, 110, 0.26)',
        previewImage: ezrxPreviewImg,
        screenTitle: 'EZRx+ Storefront',
        screenStatus: '24/7 Live',
        metrics: [
          { label: 'Active SKUs', value: '1.2k+' },
          { label: 'Availability', value: '24/7' },
        ],
        cards: [
          {
            title: 'Advanced Search & Recommendations',
            subtitle: 'Instant autocomplete & personalized picks',
            badge: 'Search',
          },
          {
            title: 'Product QR Scan & Categories',
            subtitle: 'Barcode lookup across medical supplies',
            badge: 'Scan',
          },
        ],
        quickActions: ['Categories', 'Promotions', 'QR Scan'],
        keyFeatures: [
          'Advanced Search with personalized product recommendations',
          'Diverse medical supplies & consumer health category browser',
          'Built-in Product QR & barcode scan for instant details',
          'Centralized Promotions, Orders & Returns management 24/7',
        ],
      },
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
      preview: {
        category: 'Telehealth · Care Platform',
        tagline: 'Calm patient-first UI built for smooth doctor visits',
        accent: '#10b981',
        accentGlow: 'rgba(16, 185, 129, 0.22)',
        previewImage: ezconsultPreviewImg,
        screenTitle: 'Patient Care Hub',
        screenStatus: 'Consult Ready',
        metrics: [
          { label: 'Next Slot', value: 'Today' },
          { label: 'Care Mode', value: 'Video / Rx' },
        ],
        cards: [
          {
            title: 'Upcoming Consultation',
            subtitle: 'General Practice · Confirmed slot',
            badge: 'Live',
          },
          {
            title: 'Digital E-Prescription',
            subtitle: 'Secure consultation summary & Rx',
            badge: 'Verified',
          },
        ],
        quickActions: ['Book Visit', 'Join Call', 'My Rx'],
        keyFeatures: [
          'Streamlined appointment booking and patient consultation flows',
          'Consistent cross-platform experience maintained across iOS & Android',
          'Proactive stability fixes and continuous production enhancements',
        ],
      },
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
      platforms: ['iOS', 'Android'],
      links: [
        {
          label: 'App Store',
          platform: 'ios',
          url: 'https://apps.apple.com/in/app/planit-nutrition/id6740267648',
        },
        {
          label: 'Google Play',
          platform: 'android',
          url: 'https://play.google.com/store/apps/details?id=planit.club.planitp&pcampaignid=web_share',
        },
      ],
      preview: {
        category: 'Health & Wellness',
        tagline: 'Energetic daily tracker with clean macro & meal cards',
        accent: '#22c55e',
        accentGlow: 'rgba(34, 197, 94, 0.22)',
        previewImage: planitPreviewImg,
        screenTitle: 'Get Fresh Food & Fitness products',
        screenStatus: '24/7 Live',
        metrics: [
          { label: 'Fresh Food', value: '100%' },
          { label: 'Fitness Goal Progress', value: '7d Streak' },
        ],
        cards: [
          {
            title: 'Best meal & fitness product',
            subtitle: 'Balanced daily nutrition along with fitness product',
            badge: 'Today',
          },
          {
            title: 'Progress & Hydration',
            subtitle: 'Firebase-synced wellness milestones',
            badge: '+240 kcal',
          },
        ],
        quickActions: ['Log Meal', 'Macros', 'Plan'],
        keyFeatures: [
          'Interactive daily nutrition, meals, and fitness products',
          'Clean architecture backed by Firebase for responsive real-time sync',
          'Polished iOS-first visual hierarchy and intuitive card workflows',
        ],
      },
    },
    {
      id: 'planit-nutrition-service-provider',
      title: 'PlanIT SP',
      role: 'Flutter Developer',
      company: 'Nextzen Minds',
      summary:
        'Nutrition and wellness service provider mobile application crafted with clean architecture, delivering core user workflows in close collaboration with the product team.',
      highlights: [
        'Implemented key features across the mobile application',
        'Focused on clean architecture, timely releases, and continuous refinement',
      ],
      tags: ['Flutter', 'Dart', 'Firebase', 'Clean Architecture'],
      platforms: ['iOS', 'Android'],
      links: [
        {
          label: 'Google Play',
          platform: 'android',
          url: 'https://play.google.com/store/apps/details?id=planit.club.planit.sp&pcampaignid=web_share',
        },
      ],
      preview: {
        category: 'Health & Wellness',
        tagline: 'Energetic daily tracker with clean macro & meal cards',
        accent: '#22c55e',
        accentGlow: 'rgba(34, 197, 94, 0.22)',
        previewImage: planitSPPreviewImg,
        screenTitle: 'Daily Wellness',
        screenStatus: 'Goal On Track',
        metrics: [
          { label: 'Daily Target', value: '84%' },
          { label: 'Check-In', value: '7d Streak' },
        ],
        cards: [
          {
            title: 'Meal & Macro Plan',
            subtitle: 'Balanced daily nutrition schedule',
            badge: 'Today',
          },
          {
            title: 'Progress & Hydration',
            subtitle: 'Firebase-synced wellness milestones',
            badge: '+240 kcal',
          },
        ],
        quickActions: ['Log Meal', 'Macros', 'Plan'],
        keyFeatures: [
          'Interactive daily nutrition, meal planning, and wellness tracking',
          'Clean architecture backed by Firebase for responsive real-time sync',
          'Polished iOS-first visual hierarchy and intuitive card workflows',
        ],
      },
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
      platforms: ['iOS', 'Android'],
      links: [
        {
          label: 'App Store',
          platform: 'ios',
          url: 'https://apps.apple.com/in/app/brainstake/id6755523007',
        },
        {
          label: 'Google Play',
          platform: 'android',
          url: 'https://play.google.com/store/apps/details?id=com.brainstake.app.prod',
        },
      ],
      preview: {
        category: 'Education platform · Solo Build',
        tagline: 'Bold modern dashboard crafted end-to-end in Flutter',
        accent: '#8b5cf6',
        accentGlow: 'rgba(139, 92, 246, 0.24)',
        previewImage: brainstakePreviewImg,
        screenTitle: 'Activity Feed',
        screenStatus: 'Production',
        metrics: [
          { label: 'Architecture', value: 'Clean' },
          { label: 'Delivery', value: 'End-to-End' },
        ],
        cards: [
          {
            title: 'Interactive Workspace',
            subtitle: 'Modular Flutter screens & smooth nav',
            badge: 'v1.0+',
          },
          {
            title: 'Store Release Pipeline',
            subtitle: 'Signed builds & Play Console delivery',
            badge: 'Live',
          },
        ],
        quickActions: ['Explore', 'Activity', 'Profile'],
        keyFeatures: [
          'Designed and built solo from clean Flutter architecture to release',
          'Responsive component system with fluid state transitions',
          'Complete production signing, store packaging, and release ownership',
        ],
      },
    },
    {
      id: 'brainstake admin',
      title: 'BrainStake Admin',
      role: 'Solo Flutter Developer',
      company: 'Nextzen Minds',
      summary:
        'End-to-end mobile application developed independently from architecture and implementation through store release management.',
      highlights: [
        'Built as the sole Flutter Developer responsible for full app delivery',
        'Managed code quality and App Store / Play Store deployment workflows',
      ],
      tags: ['Flutter', 'Dart', 'Solo Ownership', 'Store Deployment'],
      platforms: ['iOS', 'Android'],
      links: [
        {
          label: 'App Store',
          platform: 'ios',
          url: 'https://apps.apple.com/in/app/brainstake-admin/id6756042935',
        },
        {
          label: 'Google Play',
          platform: 'android',
          url: 'https://play.google.com/store/apps/details?id=com.brainstake.admin.app.prod',
        },
      ],
      preview: {
        category: 'Education platform · Solo Build',
        tagline: 'Bold modern dashboard crafted end-to-end in Flutter',
        accent: '#8b5cf6',
        previewImage: brainstakeAdminPreviewImg,
        accentGlow: 'rgba(139, 92, 246, 0.24)',
        screenTitle: 'Activity Feed',
        screenStatus: 'Production',
        metrics: [
          { label: 'Architecture', value: 'Clean' },
          { label: 'Delivery', value: 'End-to-End' },
        ],
        cards: [
          {
            title: 'Interactive Workspace',
            subtitle: 'Modular Flutter screens & smooth nav',
            badge: 'v1.0+',
          },
          {
            title: 'Store Release Pipeline',
            subtitle: 'Signed builds & Play Console delivery',
            badge: 'Live',
          },
        ],
        quickActions: ['Explore', 'Activity', 'Profile'],
        keyFeatures: [
          'Designed and built solo from clean Flutter architecture to release',
          'Responsive component system with fluid state transitions',
          'Complete production signing, store packaging, and release ownership',
        ],
      },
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
        'Developed BrainStake and BrainStake Admin as the sole Flutter Developer, overseeing architecture, implementation, and App Store & Play Store releases.',
      ],
      tech: ['Flutter', 'Dart', 'Firebase', 'App Store', 'Play Store'],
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
      items: ['Flutter SDK (4+ yrs)', 'Dart', 'Flutter Web', 'Flutter Bloc'],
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
