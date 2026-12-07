export const coverImages = [
  'https://images.pexels.com/photos/1254140/pexels-photo-1254140.jpeg',
  'https://images.pexels.com/photos/37761567/pexels-photo-37761567.jpeg',
  'https://images.pexels.com/photos/38980878/pexels-photo-38980878.jpeg',
  'https://images.pexels.com/photos/1661179/pexels-photo-1661179.jpeg',
  'https://images.pexels.com/photos/2194261/pexels-photo-2194261.jpeg',
  'https://images.pexels.com/photos/1404819/pexels-photo-1404819.jpeg',
  'https://images.pexels.com/photos/2317904/pexels-photo-2317904.jpeg',
  'https://images.pexels.com/photos/567540/pexels-photo-567540.jpeg',
  'https://images.pexels.com/photos/36939186/pexels-photo-36939186.jpeg',
  'https://images.pexels.com/photos/372166/pexels-photo-372166.jpeg',
  'https://images.pexels.com/photos/265920/pexels-photo-265920.jpeg',
  'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg',
  'https://images.pexels.com/photos/1741205/pexels-photo-1741205.jpeg',
  'https://images.pexels.com/photos/1573324/pexels-photo-1573324.jpeg',
  'https://images.pexels.com/photos/416160/pexels-photo-416160.jpeg',
] as const

export const businessOfferings = [
  {
    title: 'Product design',
    description:
      'I map user flows, wireframe, prototype, and design high-fidelity interfaces in Figma so the product is clear before a line of code ships.',
  },
  {
    title: 'Frontend engineering',
    description:
      'I build responsive, accessible Vue.js and TypeScript interfaces with Tailwind CSS, reusable components, REST API integration, and the performance bar a real product needs.',
  },
  {
    title: 'Design to code',
    description:
      'I design the experience and I implement it. That is the same path I use on learning platforms, fintech dashboards, and booking products.',
  },
  {
    title: 'Product UX',
    description:
      'I tighten onboarding, navigation, and conversion on products people already use: credit, learning, bookings, and landing pages that have to rank.',
  },
] as const

export const achievements = [
  { value: 'Vue.js', label: 'Frontend shipped in production' },
  { value: 'Figma', label: 'Flows, prototypes, and UI systems' },
  { value: 'EdTech', label: 'LMS work at IvoryLearn' },
  { value: 'Fintech', label: 'Credit UX at PeerPay Network' },
  { value: 'Beauty', label: 'Booking products for Luvie' },
] as const

export const skills = [
  { group: 'Design', tags: ['Figma', 'Wireframing', 'Prototyping', 'User Flows', 'Design Systems'] },
  { group: 'Frontend', tags: ['Vue.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { group: 'Engineering', tags: ['Pinia', 'REST APIs', 'JSON', 'Responsive Design', 'Cross-browser Compatibility'] },
  { group: 'Product', tags: ['Figma', 'SEO', 'Accessibility', 'Performance Optimization'] },
  { group: 'Tools', tags: ['Git', 'GitHub'] },
] as const

export type Product = {
  title: string
  year: string
  pitch: string
  detail: string[]
  url?: string
  urlLabel?: string
  /** Still poster / fallback for the portfolio card. */
  image?: string
  imageAlt?: string
  /** Optional product demo video (mp4). Plays on hover and in the detail dialog. */
  video?: string
  /** Hostname shown in the portfolio browser chrome. */
  imageHost?: string
  /** Internal site path. When set, product opens this page instead of the modal. */
  page?: string
  isNew?: boolean
  /** When set, consecutive cards share one header (label + period) in the projects grid. */
  productGroup?: {
    id: string
    label: string
    period: string
  }
  /** Shown instead of `year` on the card for surfaces under the same employer/product. */
  surfaceLabel?: string
  /** Extra screenshots shown below the main image/video in the detail dialog. */
  gallery?: { src: string, alt: string }[]
}

export const products: Product[] = [
  {
    title: 'JobBox',
    year: 'Mar 2026 – Oct 2026',
    url: 'https://getjobbox.com',
    urlLabel: 'Visit JobBox',
    image: '/profile/portfolio/jobbox.jpg',
    video: '/profile/portfolio/jobbox.mp4',
    imageAlt: 'JobBox homepage with the headline Save 15+ hours weekly, Recruit Faster with AI.',
    imageHost: 'getjobbox.com',
    pitch: 'Frontend development for an AI-powered recruitment platform: landing pages, recruiter and candidate dashboards, and REST API integrations.',
    detail: [
      'As frontend engineer at JobBox AI, I developed responsive product interfaces and landing pages for an AI-powered recruitment platform using Vue.js, JavaScript (ES6+), and Tailwind CSS.',
      'I built recruiter- and candidate-facing dashboards and recruitment workflows, the frontend of Veenna (JobBox’s AI-workers workspace), and integrated REST APIs to manage application data.',
      'I built reusable UI components and collaborated with product designers and backend engineers on accessible, performant features.',
    ],
  },
  {
    title: 'veenna',
    year: 'Mar 2026 – Oct 2026',
    url: 'https://veenna.getjobbox.com',
    urlLabel: 'Visit veenna',
    image: '/profile/portfolio/veenna.jpg',
    video: '/profile/portfolio/veenna.mp4',
    imageAlt: 'veenna home dashboard greeting Blessing, with Marv Magic, a 14-day streak, and sidebar navigation.',
    imageHost: 'veenna.getjobbox.com',
    pitch: 'A product of JobBox AI: an AI-workers workspace product.',
    detail: [
      'Veenna is JobBox AI’s AI-workers workspace product. I worked on its frontend as part of my role at JobBox AI.',
    ],
  },
  {
    title: 'IvoryLearn',
    year: 'Oct 2025 – Mar 2026',
    url: 'https://www.ivorylearn.com',
    urlLabel: 'Visit IvoryLearn',
    image: '/profile/portfolio/ivorylearn.jpg',
    video: '/profile/portfolio/ivorylearn.mp4',
    imageAlt: 'IvoryLearn homepage with the headline Empowering Women to Build Careers and Grow Their Businesses.',
    imageHost: 'ivorylearn.com',
    pitch: 'LMS interfaces and public site for a digital skills academy.',
    detail: [
      'I built and styled responsive learning management system (LMS) pages in Astro and Tailwind CSS.',
      'I integrated frontend features with backend APIs and improved layouts, navigation, accessibility, and SEO across learning pages.',
    ],
  },
  {
    title: 'Luvie',
    year: '2025',
    url: 'https://luvie.io',
    urlLabel: 'Visit Luvie',
    image: '/profile/portfolio/luvie.jpg',
    video: '/profile/portfolio/luvie.mp4',
    imageAlt: 'Luvie homepage with the headline The Connected Hair Ecosystem for Afro-Textured Hair.',
    imageHost: 'luvie.io',
    pitch: 'Frontend development for responsive booking on a beauty services marketplace, with backend collaboration.',
    detail: [
      'I worked as the frontend developer for Luvie, building the product interface and responsive booking flows. I collaborated with another full-stack developer on the backend.',
      'Customers can find a stylist and complete a booking on the devices they already use.',
    ],
  },
  {
    title: 'Boltcliq',
    year: 'Jan 2024 – Dec 2024',
    url: 'https://boltcliq.com',
    urlLabel: 'Visit Boltcliq',
    image: '/profile/portfolio/boltcliq.jpg',
    video: '/profile/portfolio/boltcliq.mp4',
    imageAlt: 'Boltcliq homepage with the headline Build the digital systems your next phase depends on.',
    imageHost: 'boltcliq.com',
    pitch: 'Frontend internship: responsive marketing pages in HTML, CSS, and JavaScript.',
    detail: [
      'I built responsive web pages using HTML, CSS and JavaScript.',
      'I optimised UI components for mobile responsiveness and cross-browser compatibility, and debugged and improved frontend performance alongside senior developers.',
    ],
  },
  {
    title: 'BeautiGo',
    year: '2026',
    image: '/profile/portfolio/beautigo-hero.jpg',
    imageAlt: 'BeautiGo landing page headline Walk into every room looking like the main character, with Browse Artists and Explore the Feed buttons.',
    pitch: 'Personal project: product design in Figma for an on-demand beauty platform.',
    detail: [
      'BeautiGo is a personal project. I designed the artist acquisition experience for an on-demand beauty platform in Figma, focusing on trust, the booking flow, and onboarding conversion.',
      'The flows had to help stylists sign up and give customers enough confidence to book without friction. This is a design concept only; I have not built the product.',
    ],
    gallery: [
      {
        src: '/profile/portfolio/beautigo-for-artists.jpg',
        alt: 'BeautiGo artist acquisition page with the headline Your talent is not the problem, your visibility is, and a Join for free today button.',
      },
      {
        src: '/profile/portfolio/beautigo-feed.jpg',
        alt: 'BeautiGo featured looks feed showing makeup artist portfolios with the headline Fall in love with a look, meet the artist behind it.',
      },
    ],
  },
]

export type CompanyRole = {
  role: string
  period?: string
}

export type Company = {
  title: string
  role: string
  year: string
  status: string
  url?: string
  /** Internal site path for dedicated company/product page. */
  page?: string
  flagship?: boolean
  affiliation?: string
  roles?: CompanyRole[]
}

export type CompanyIndustryGroup = {
  industry: string
  companies: Company[]
}

export const companies: CompanyIndustryGroup[] = [
  {
    industry: 'Recruitment',
    companies: [
      {
        title: 'JobBox AI',
        role: 'Frontend Engineer',
        affiliation: 'AI-powered recruitment platform',
        year: '2026',
        status: 'Mar 2026 – Oct 2026',
        url: 'https://getjobbox.com',
        roles: [{ role: 'Frontend Engineer', period: 'Mar 2026 – Oct 2026' }],
      },
    ],
  },
  {
    industry: 'Education',
    companies: [
      {
        title: 'IvoryLearn',
        role: 'Frontend Developer',
        affiliation: 'Learning management interfaces',
        year: '2025',
        status: 'Oct 2025 – Mar 2026',
        url: 'https://ivorylearn.com',
        roles: [{ role: 'Frontend Developer', period: 'Oct 2025 – Mar 2026' }],
      },
    ],
  },
  {
    industry: 'Fintech',
    companies: [
      {
        title: 'PeerPay Network',
        role: 'UI/UX Product Designer',
        affiliation: 'Digital credit products',
        year: '2025',
        status: 'Apr 2025 – Nov 2026',
        url: 'https://peerpaynetwork.com',
        roles: [{ role: 'UI/UX Product Designer', period: 'Apr 2025 – Nov 2026' }],
      },
    ],
  },
  {
    industry: 'Agency',
    companies: [
      {
        title: 'Boltcliq',
        role: 'Frontend Web Development Intern',
        year: '2024',
        status: 'Jan 2024 – Dec 2024',
        url: 'https://boltcliq.com',
        roles: [{ role: 'Frontend Web Development Intern', period: 'Jan 2024 – Dec 2024' }],
      },
    ],
  },
]

export type ExperienceRole = {
  role: string
  period?: string
}

export type ExperienceGroup = {
  company: string
  url?: string
  page?: string
  detail?: string
  /** Short write-up shown when the experience card expands. */
  summary: string
  roles: ExperienceRole[]
}

export const experience: ExperienceGroup[] = [
  {
    company: 'JobBox AI',
    url: 'https://getjobbox.com',
    detail: 'AI-powered recruitment platform',
    summary:
      'I developed responsive product interfaces and landing pages for JobBox, an AI-powered recruitment platform, using Vue.js, JavaScript, and Tailwind CSS. I built recruiter and candidate dashboards, recruitment workflows, and the frontend of Veenna, JobBox’s AI-workers workspace product, and integrated REST APIs to manage application data.',
    roles: [
      { role: 'Frontend Engineer', period: 'Mar 2026 – Oct 2026' },
    ],
  },
  {
    company: 'PeerPay Network',
    url: 'https://peerpaynetwork.com',
    detail: 'Digital credit products',
    summary:
      'I designed web and mobile fintech experiences in Figma, including credit and blockchain dashboards, mobile app interfaces, and product landing pages. I created user flows, wireframes, and interactive prototypes, maintained reusable design system components, and worked with product managers and engineers through handoff and QA.',
    roles: [
      { role: 'UI/UX Product Designer', period: 'Apr 2025 – Nov 2026' },
    ],
  },
  {
    company: 'IvoryLearn',
    url: 'https://ivorylearn.com',
    detail: 'Learning management interfaces',
    summary:
      'I built and styled responsive LMS pages in Astro and Tailwind CSS, integrated frontend features with backend APIs, and improved layouts, navigation, accessibility, and SEO across learning pages.',
    roles: [
      { role: 'Frontend Developer', period: 'Oct 2025 – Mar 2026' },
    ],
  },
  {
    company: 'Boltcliq',
    url: 'https://boltcliq.com',
    detail: 'Software development agency',
    summary:
      'I built responsive web pages in HTML, CSS, and JavaScript, optimized UI components for mobile responsiveness and cross-browser compatibility, and debugged and improved frontend performance with senior developers.',
    roles: [
      { role: 'Frontend Web Development Intern', period: 'Jan 2024 – Dec 2024' },
    ],
  },
]
