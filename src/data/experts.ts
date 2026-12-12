import type { ExpertHost, HostBadge, HostService } from '../types'

export const HOST_BADGES: HostBadge[] = [
  {
    slug: 'google-verified',
    name: 'Google Verified',
    subtitle: 'Signed up using valid Gmail ID',
    description:
      'Confirms the host authenticated directly with a verified Google account via OAuth—enabling real identity continuity and two-way Google Calendar synchronization.',
    criteria: [
      'Authenticated via official Google OAuth sign-in',
      'Confirmed active Gmail address ownership',
      'Eligible for seamless Google Calendar & Google Meet sync',
    ],
    assetPath: '/badges/google-verified.png',
    verificationNote:
      'Illustrative display of the reference Google Verified badge from Meeticulous. Google does not endorse this independent redesign concept.',
  },
  {
    slug: 'linkedin-verified',
    name: 'LinkedIn Verified',
    subtitle: 'Verified ownership of LinkedIn account',
    description:
      'Confirms the host linked and verified ownership of their public LinkedIn profile, giving prospective guests clear professional context before booking.',
    criteria: [
      'Authenticated ownership of an active LinkedIn profile',
      'Consistent professional title and background visibility',
      'Helps corporate, consulting, and technical guests verify expertise',
    ],
    assetPath: '/badges/linkedin-verified.png',
    verificationNote:
      'Illustrative display of the reference LinkedIn Verified badge from Meeticulous. LinkedIn does not endorse this independent redesign concept.',
  },
  {
    slug: 'reliable-host',
    name: 'Reliable Host',
    subtitle: '25+ completed bookings · 0 host cancellations (90 days)',
    description:
      'Earned strictly through consistent performance—awarded automatically when a host reaches 25 or more completed sessions with zero host-initiated cancellations over the past 90 days.',
    criteria: [
      '25+ completed appointments verified on Meeticulous',
      'Zero host-initiated cancellations in the last 90 days',
      'Automatically monitored and revoked if cancellation reliability drops',
    ],
    assetPath: '/badges/reliable-host.png',
    verificationNote:
      'Reproduces the official Meeticulous Reliable Host gold-shield emblem and eligibility rule as shown on Shubham Datarkar’s public profile.',
  },
]

export const EXPERTS_DATA: ExpertHost[] = [
  {
    username: 'sndatarkar',
    name: 'Shubham Datarkar',
    title: 'Digital Marketer',
    location: 'Nagpur',
    bio: 'I build Meeticulous, the booking and payments platform for Indian creators and service businesses, from Nagpur. Before that I spent years running ads, SEO and funnels for clinics, coaches and studios. Here I share what actually fills a calendar: teardowns, templates, courses and a small membership where I build in public.',
    initials: 'SD',
    photo: '/images/hosts/sndatarkar.jpg',
    servicesCount: 4,
    bookingsCount: 26,
    badges: ['google-verified', 'linkedin-verified', 'reliable-host'],
    digitalProductsNote: '7 Guides · Free – ₹799',
    coursesNote: '2 Courses · 14 lessons',
    membershipNote: "Shubham's Inner Loop · 3 Tiers",
    socialLinks: [
      { label: 'Instagram', href: 'https://instagram.com/sndatarkar' },
      { label: 'LinkedIn', href: 'https://linkedin.com/in/sndatarkar' },
      { label: 'X', href: 'https://x.com/sndatarkar' },
    ],
    services: [
      {
        slug: 'seo-consultation',
        title: 'SEO Consultation',
        description:
          "An SEO consultation gives you a focused expert review of your site's search performance and a clear list of fixes to prioritize next.",
        durationMinutes: 30,
        mode: 'Google Meet',
        priceInr: 0,
        category: 'Marketing & Growth',
        bookingsCount: 7,
      },
      {
        slug: 'meeticulous-demo',
        title: 'Meeticulous Demo',
        description:
          'Discover the complete Meeticulous experience through a personalized product demonstration.',
        durationMinutes: 15,
        mode: 'Google Meet',
        priceInr: 0,
        category: 'Platform Onboarding',
        bookingsCount: 9,
      },
      {
        slug: 'demo-growth-sprint-workshop',
        title: 'Growth Sprint Workshop',
        description: 'Small-group 30-day growth plan tailored to service businesses and solo creators.',
        durationMinutes: 90,
        mode: 'Google Meet',
        priceInr: 999,
        category: 'Marketing & Growth',
        bookingsCount: 5,
      },
      {
        slug: 'demo-funnel-teardown',
        title: 'Funnel Teardown',
        description: 'Live teardown of your booking funnel with actionable conversion upgrades.',
        durationMinutes: 45,
        mode: 'Google Meet',
        priceInr: 1499,
        category: 'Marketing & Growth',
        bookingsCount: 5,
      },
    ],
  },
  {
    username: 'aastha-nikhare',
    name: 'Aastha Nikhare',
    title: 'Software Engineer',
    location: 'Nagpur',
    bio: 'Software Engineer helping developers prepare for backend interviews, whiteboard real system design prompts, and ship sharper engineering portfolios and resumes.',
    initials: 'AN',
    servicesCount: 5,
    bookingsCount: 23,
    badges: ['google-verified'],
    digitalProductsNote: '5 Guides · Free – ₹699',
    coursesNote: '2 Courses · 14 lessons',
    membershipNote: 'The Engineering Desk · 1 Member',
    services: [
      {
        slug: 'demo-system-design-session',
        title: 'System Design Session',
        description: 'Whiteboard a real design prompt with architectural trade-offs and scaling feedback.',
        durationMinutes: 60,
        mode: 'Google Meet',
        priceInr: 1999,
        category: 'Engineering & Career',
        bookingsCount: 5,
      },
      {
        slug: 'demo-resume-portfolio-review',
        title: 'Resume + Portfolio Review',
        description: 'Line-by-line resume and GitHub pass to sharpen signal for engineering recruiters.',
        durationMinutes: 30,
        mode: 'Google Meet',
        priceInr: 699,
        category: 'Engineering & Career',
        bookingsCount: 5,
      },
      {
        slug: 'mock-interview',
        title: 'Mock Interview',
        description: 'Full-loop mock interview with structured rubric feedback and next steps.',
        durationMinutes: 60,
        mode: 'Google Meet',
        priceInr: 1499,
        category: 'Engineering & Career',
        bookingsCount: 5,
      },
      {
        slug: 'career-guidance-session-30-min',
        title: 'Career Guidance Session (30 Min)',
        description:
          'Get personalized career guidance to clarify your next move, evaluate options, and build an actionable plan in one 30-minute session.',
        durationMinutes: 30,
        mode: 'Google Meet',
        priceInr: 1000,
        category: 'Engineering & Career',
      },
      {
        slug: 'code-review',
        title: 'Code Review',
        description: 'Focused 30-minute engineering review of your codebase structure and PR habits.',
        durationMinutes: 30,
        mode: 'Google Meet',
        priceInr: 0,
        category: 'Engineering & Career',
        bookingsCount: 8,
      },
    ],
  },
  {
    username: 'sakshikm',
    name: 'Sakshi Milmile',
    title: 'Software Engineer',
    location: 'Nagpur',
    bio: 'Software Engineer focused on practical AI support workflows, chatbot fine-tuning, and reliable AI tooling for customer-facing teams.',
    initials: 'SM',
    servicesCount: 2,
    bookingsCount: 0,
    badges: ['google-verified'],
    digitalProductsNote: '2 Guides · Free – ₹9,999',
    coursesNote: '1 Course · 1 lesson',
    membershipNote: 'Annual Kit Giveaway on 31/12 · 2 Tiers',
    services: [
      {
        slug: 'technical-support-for-ai-developement',
        title: 'Technical support for AI Development',
        description:
          'Help customers resolve complex issues or build and run AI tools that power support workflows.',
        durationMinutes: 30,
        mode: 'Google Meet',
        priceInr: 1499,
        category: 'AI & Automation',
        isNew: true,
      },
      {
        slug: 'ai-chatbot-training',
        title: 'AI Chatbot Training',
        description:
          'An AI chatbot trainer helps you build, fine-tune, and test chatbot responses so your bot answers accurately and sounds on-brand.',
        durationMinutes: 15,
        mode: 'Google Meet',
        priceInr: 999,
        category: 'AI & Automation',
      },
    ],
  },
  {
    username: 'diksha-karpe',
    name: 'Diksha Karpe',
    title: 'Content Writer',
    location: 'India',
    bio: 'Content Writer focused on clear, search-friendly web copy and practical SEO optimization for independent brands and service websites.',
    initials: 'DK',
    photo: '/images/hosts/diksha-karpe.jpg',
    servicesCount: 1,
    bookingsCount: 0,
    badges: ['google-verified'],
    services: [
      {
        slug: 'website-seo-optimization',
        title: 'Website SEO Optimization',
        description:
          "Improve your website's search engine ranking and boost online visibility with practical SEO strategies.",
        durationMinutes: 30,
        mode: 'Google Meet',
        priceInr: 0,
        category: 'Content & SEO',
      },
    ],
  },
  {
    username: 'tithi',
    name: 'Tithi',
    title: 'Fitness Coach',
    location: 'India',
    bio: "I help run the Meeticulous community — welcoming new creators, answering everyday questions, and making sure nobody's left waiting. Book a slot below if you want a hand getting set up.",
    initials: 'TI',
    servicesCount: 5,
    bookingsCount: 0,
    badges: ['google-verified'],
    services: [
      {
        slug: 'community-welcome-call',
        title: 'Community welcome call',
        description: "New here? Let's get you set up cleanly on Meeticulous.",
        durationMinutes: 15,
        mode: 'Google Meet',
        priceInr: 0,
        category: 'Platform Onboarding',
      },
      {
        slug: 'creator-strategy-session',
        title: 'Creator strategy session',
        description: 'Turn your time and expertise into structured paid bookings.',
        durationMinutes: 30,
        mode: 'Google Meet',
        priceInr: 499,
        category: 'Marketing & Growth',
      },
      {
        slug: 'booking-setup-help',
        title: 'Booking setup help',
        description: 'Get your booking page, slots, and services live properly.',
        durationMinutes: 20,
        mode: 'Google Meet',
        priceInr: 299,
        category: 'Platform Onboarding',
      },
      {
        slug: 'ask-me-anything',
        title: 'Ask me anything',
        description: 'Bring your questions about bookings, pricing, or workflows.',
        durationMinutes: 30,
        mode: 'Google Meet',
        priceInr: 0,
        category: 'Platform Onboarding',
      },
      {
        slug: 'personal-training-session',
        title: 'Personal training session',
        description: 'Guided 30-minute personal fitness & habit coaching session.',
        durationMinutes: 30,
        mode: 'Google Meet',
        priceInr: 100,
        category: 'Fitness & Wellness',
      },
    ],
  },
]

export interface MarketplaceServiceRow {
  host: ExpertHost
  service: HostService
}

export const ALL_MARKETPLACE_SERVICES: MarketplaceServiceRow[] = EXPERTS_DATA.flatMap((host) =>
  host.services.map((service) => ({ host, service })),
)

export function getExpertByUsername(username: string): ExpertHost | undefined {
  return EXPERTS_DATA.find((e) => e.username === username)
}

export function getServiceByHostAndSlug(
  username: string,
  serviceSlug: string,
): MarketplaceServiceRow | undefined {
  const host = getExpertByUsername(username)
  if (!host) return undefined
  const service = host.services.find((s) => s.slug === serviceSlug)
  if (!service) return undefined
  return { host, service }
}
