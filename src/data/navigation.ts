import type { FooterColumn, NavMenuConfig } from '../types'

export const BASE_LIVE_URL = 'https://meeticulous.com'

export const NAV_MENUS: NavMenuConfig[] = [
  {
    id: 'features',
    label: 'Features',
    columns: [
      {
        heading: 'Core Platform',
        items: [
          {
            label: 'Online scheduling',
            description: '24/7 self-serve calendar & time-slot booking',
            href: '/features/online-scheduling',
            iconName: 'CalendarCheck',
          },
          {
            label: 'Booking pages',
            description: 'Your personal meeticulous.com/your-name page',
            href: '/features/booking-pages',
            iconName: 'LayoutGrid',
          },
          {
            label: 'Upfront payments',
            description: 'UPI, cards & netbanking powered by Razorpay',
            href: '/features/payments',
            iconName: 'IndianRupee',
          },
          {
            label: 'Client management',
            description: 'Self-building client book, notes & rebook nudges',
            href: '/features/client-management',
            iconName: 'Users',
          },
          {
            label: 'Digital products',
            description: 'Guides, video courses & memberships',
            href: '/features/digital-products',
            iconName: 'Package',
          },
        ],
      },
      {
        heading: 'Automation & Insights',
        items: [
          {
            label: 'Google Calendar sync',
            description: 'Two-way busy-time check & auto Google Meet',
            href: '/features/google-calendar',
            iconName: 'RefreshCw',
          },
          {
            label: 'Automated reminders',
            description: 'Email & WhatsApp confirmations, 24h & 1h alerts',
            href: '/features/notifications',
            iconName: 'BellRing',
          },
          {
            label: 'Availability rules',
            description: 'Working hours, buffer time, lead time & breaks',
            href: '/features/availability',
            iconName: 'Clock',
          },
          {
            label: 'Analytics & intelligence',
            description: 'Bookings, conversion trends & cohort insights',
            href: '/features/analytics',
            iconName: 'BarChart3',
          },
          {
            label: 'Reviews & host badges',
            description: 'Verified booking reviews & trust credentials',
            href: '/features/reviews',
            iconName: 'ShieldCheck',
          },
        ],
      },
    ],
    promo: {
      eyebrow: 'All 10 Core Features',
      title: 'Explore the complete toolkit',
      description:
        'See how scheduling, UPI checkout, reminders, and analytics work together in one calm interface.',
      ctaLabel: 'View Features Overview',
      href: '/features',
    },
  },
  {
    id: 'industries',
    label: 'Industries',
    columns: [
      {
        heading: 'Medical Specialists',
        items: [
          { label: 'Dentists', href: '/for/dentists', iconName: 'Stethoscope' },
          { label: 'General Physicians', href: '/for/doctors', iconName: 'HeartPulse' },
          { label: 'Physiotherapists', href: '/for/physiotherapists', iconName: 'Activity' },
          { label: 'Dermatologists', href: '/for/dermatologists', iconName: 'Sparkles' },
          { label: 'Nutritionists', href: '/for/nutritionists', iconName: 'Apple' },
        ],
      },
      {
        heading: 'Advisory & Firms',
        items: [
          { label: 'Business Consultants', href: '/for/business-consultant', iconName: 'Briefcase' },
          { label: 'Chartered Accountants', href: '/for/chartered-accountants', iconName: 'Calculator' },
          { label: 'Architects & Designers', href: '/for/architects', iconName: 'Compass' },
          { label: 'Lawyers & Advocates', href: '/for/lawyers', iconName: 'Scale' },
          { label: 'Astrologers', href: '/for/astrologers', iconName: 'Sun' },
        ],
      },
      {
        heading: 'Creators & Venues',
        items: [
          { label: 'Coaches & Mentors', href: '/for/coaches', iconName: 'Target' },
          { label: 'Yoga & Fitness Trainers', href: '/for/yoga-instructors', iconName: 'Flame' },
          { label: 'Tutors & Educators', href: '/for/tutors', iconName: 'GraduationCap' },
          { label: 'Freelancers', href: '/for/freelancers', iconName: 'Laptop' },
          { label: 'Coworking & Studios', href: '/for/coworking-spaces', iconName: 'Building2' },
        ],
      },
    ],
    promo: {
      eyebrow: '35+ Professions',
      title: 'Built around your practice',
      description:
        'Tailored appointment flows for clinics, consultants, coaches, creators, and bookable spaces across India.',
      ctaLabel: 'Browse all industries',
      href: '/solutions',
    },
  },
  {
    id: 'resources',
    label: 'Resources',
    columns: [
      {
        heading: 'Free Tools & Templates',
        items: [
          {
            label: 'Free calculators hub',
            description: 'No-show loss, GST & earnings estimators',
            href: '/tools',
            iconName: 'Calculator',
          },
          {
            label: 'No-show cost calculator',
            description: 'See monthly & annual missed-session revenue',
            href: '/tools/no-show-cost-calculator',
            iconName: 'AlertTriangle',
          },
          {
            label: 'GST calculator',
            description: 'Inclusive & exclusive CGST / SGST breakdown',
            href: '/tools/gst-calculator',
            iconName: 'Receipt',
          },
          {
            label: 'Earnings calculator',
            description: 'Compare Starter vs Pro take-home earnings',
            href: '/earnings-calculator',
            iconName: 'TrendingUp',
          },
          {
            label: 'Message templates',
            description: 'WhatsApp, SMS, email & Hindi copy-paste scripts',
            href: '/templates',
            iconName: 'MessageSquareText',
          },
        ],
      },
      {
        heading: 'Learn & Explore',
        items: [
          {
            label: 'Resources hub',
            description: 'Every guide, tool & template in one place',
            href: '/resources',
            iconName: 'BookOpen',
          },
          {
            label: 'Booking glossary',
            description: 'All 30 plain-English scheduling & UPI terms',
            href: '/glossary',
            iconName: 'BookMarked',
          },
          {
            label: 'Editorial blog',
            description: 'Playbooks for Indian consultants & creators',
            href: '/blog',
            iconName: 'Newspaper',
          },
          {
            label: 'How it works',
            description: 'Six steps from setup to automatic payout',
            href: '/how-it-works',
            iconName: 'Route',
          },
          {
            label: 'By the numbers',
            description: 'Verified platform facts & architecture notes',
            href: '/stats',
            iconName: 'PieChart',
          },
        ],
      },
      {
        heading: 'Community & Trust',
        items: [
          {
            label: 'Wall of love',
            description: '16 verbatim stories from real Meeticulous hosts',
            href: '/wall-of-love',
            iconName: 'Heart',
          },
          {
            label: 'Host badges',
            description: 'Google Verified, LinkedIn Verified & Reliable Host',
            href: '/badges',
            iconName: 'Award',
          },
          {
            label: 'Careers',
            description: 'Join the remote-first team building calm tools',
            href: '/careers',
            iconName: 'Briefcase',
          },
          {
            label: 'Help & support',
            description: 'FAQs, docs & team@meeticulous.com support',
            href: '/help',
            iconName: 'LifeBuoy',
          },
          {
            label: 'UI design system',
            description: 'Interactive component & token showcase',
            href: '/components',
            iconName: 'Layers',
          },
        ],
      },
    ],
  },
]

export const FOOTER_MARQUEE_ITEMS = [
  'Online scheduling',
  'Booking pages',
  'UPI & Razorpay checkout',
  'WhatsApp & email reminders',
  'Two-way Google Calendar sync',
  '0% appointment commission on Pro',
  'Made in India',
  'Built for coaches & clinics',
  'Free forever Starter plan',
  'Live in minutes',
]

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Product',
    links: [
      { label: 'Features overview', href: '/features' },
      { label: 'Online scheduling', href: '/features/online-scheduling' },
      { label: 'Upfront payments', href: '/features/payments' },
      { label: 'Analytics & intelligence', href: '/features/analytics' },
      { label: 'Automated reminders', href: '/features/notifications' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Interactive booking demo', href: '/booking' },
    ],
  },
  {
    heading: 'Industries',
    links: [
      { label: 'All industries', href: '/solutions' },
      { label: 'Dentists & clinics', href: '/for/dentists' },
      { label: 'Business consultants', href: '/for/business-consultant' },
      { label: 'Coaches & mentors', href: '/for/coaches' },
      { label: 'Chartered accountants', href: '/for/chartered-accountants' },
      { label: 'Architects & designers', href: '/for/architects' },
      { label: 'Explore experts', href: '/explore' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Resources hub', href: '/resources' },
      { label: 'Free calculators', href: '/tools' },
      { label: 'Booking glossary (30 terms)', href: '/glossary' },
      { label: 'Message templates', href: '/templates' },
      { label: 'Editorial blog', href: '/blog' },
      { label: 'By the numbers', href: '/stats' },
      { label: 'How it works', href: '/how-it-works' },
    ],
  },
  {
    heading: 'Company & Trust',
    links: [
      { label: 'About Meeticulous', href: '/about' },
      { label: 'Wall of love', href: '/wall-of-love' },
      { label: 'Host badges', href: '/badges' },
      { label: 'Careers', href: '/careers' },
      { label: 'Help & documentation', href: '/help' },
      { label: 'Contact support', href: '/contact' },
      { label: 'Compare alternatives', href: '/compare' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Terms of service', href: '/terms' },
      { label: 'Privacy policy', href: '/privacy' },
      { label: 'Refund policy', href: '/refund' },
      { label: 'Live Meeticulous site', href: 'https://meeticulous.com', isExternal: true },
    ],
  },
]

export const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com/sndatarkar' },
  { label: 'X', href: 'https://x.com/sndatarkar' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/sndatarkar' },
  { label: 'Facebook', href: 'https://facebook.com/sndatarkar' },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/15559708785?text=Namaste%2C%20I%20want%20to%20talk%20about%20Meeticulous',
  },
  { label: 'Email', href: 'mailto:team@meeticulous.com' },
]
