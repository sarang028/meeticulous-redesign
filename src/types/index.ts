export type AppRoutePath = string

export type FilterCategory =
  | 'All Stories'
  | 'Bookings'
  | 'Payments'
  | 'Reminders'
  | 'Automation'

export type BenefitTone = 'maroon' | 'rose' | 'emerald' | 'neutral'
export type BenefitTagTone = BenefitTone
export type AvatarTone = 'maroon' | 'rose' | 'blush' | 'emerald' | 'marigold'

export interface BenefitTagItem {
  label: string
  tone: BenefitTone
}

export interface Testimonial {
  id: string
  name: string
  role: string
  initials: string
  avatarTone: AvatarTone
  quote: string
  categories: Exclude<FilterCategory, 'All Stories'>[]
  benefitTags: BenefitTagItem[]
  isFeatured?: boolean
  isQuickWin?: boolean
}

export interface CookiePreferences {
  necessary: boolean
  analytics: boolean
  marketing: boolean
  savedAt?: string
}

export interface NavItem {
  label: string
  description?: string
  href: string
  iconName?: string
  badge?: string
  isExternal?: boolean
}

export interface NavColumn {
  heading: string
  items: NavItem[]
}

export interface NavMenuConfig {
  id: 'features' | 'industries' | 'resources'
  label: string
  columns: NavColumn[]
  promo?: {
    eyebrow: string
    title: string
    description: string
    ctaLabel: string
    href: string
  }
}

export interface FooterColumn {
  heading: string
  links: NavItem[]
}

export type FeatureSlug =
  | 'online-scheduling'
  | 'payments'
  | 'analytics'
  | 'notifications'
  | 'booking-pages'
  | 'google-calendar'
  | 'availability'
  | 'digital-products'
  | 'client-management'
  | 'reviews'

export interface FeatureSpec {
  slug: FeatureSlug
  name: string
  shortLabel: string
  tagline: string
  summary: string
  highlights: string[]
  workflowSteps: { title: string; detail: string }[]
  planAvailability: 'Starter & Pro' | 'Pro & Starter (limited)' | 'Pro plan'
  faqs: { q: string; a: string }[]
}

export interface IndustrySpec {
  slug: string
  name: string
  category:
    | 'Medical Specialists'
    | 'Professional Services'
    | 'Advisory & Firms'
    | 'Health & Wellness'
    | 'Creators & Educators'
    | 'Venues & Experiences'
  headline: string
  problem: string
  benefit: string
  image: string
  imageAlt: string
  sampleSlots: string[]
  sampleService: { title: string; duration: string; price: number; mode: string }
  challenges: { title: string; detail: string }[]
  workflow: { step: string; detail: string }[]
  faqs: { q: string; a: string }[]
  featured?: boolean
}

export interface HostBadge {
  slug: 'google-verified' | 'linkedin-verified' | 'reliable-host'
  name: string
  subtitle: string
  description: string
  criteria: string[]
  assetPath: string
  verificationNote: string
}

export interface HostService {
  slug: string
  title: string
  description: string
  durationMinutes: number
  mode: 'Google Meet' | 'Online' | 'In-person' | 'Online or In-person'
  priceInr: number
  category: string
  bookingsCount?: number
  isNew?: boolean
}

export interface ExpertHost {
  username: string
  name: string
  title: string
  location: string
  bio: string
  initials: string
  photo?: string
  servicesCount: number
  bookingsCount: number
  badges: HostBadge['slug'][]
  digitalProductsNote?: string
  coursesNote?: string
  membershipNote?: string
  socialLinks?: { label: string; href: string }[]
  services: HostService[]
}

export interface GlossaryEntry {
  slug: string
  term: string
  category: 'Scheduling' | 'Payments & Tax' | 'Automation' | 'Products & Growth'
  shortDef: string
  explanation: string
  meeticulousContext: string
  relatedSlugs: string[]
}

export interface MessageTemplate {
  id: string
  title: string
  category:
    | 'Confirmation'
    | 'Reminder'
    | 'Cancellation'
    | 'Reschedule'
    | 'Follow-up'
    | 'Away Message'
    | 'Payment Reminder'
  channel: 'WhatsApp' | 'Email' | 'SMS' | 'Hindi / Hinglish'
  body: string
}

export interface BlogArticle {
  slug: string
  title: string
  category: 'Client Growth' | 'Digital Products' | 'Consultants & Firms' | 'Wellness & Creators' | 'Product Guides'
  summary: string
  image: string
  imageAlt: string
  readTimeMinutes: number
  isDemoContent: boolean
  sections: { heading: string; paragraphs: string[] }[]
  takeaways: string[]
}

export interface CareerRole {
  slug: string
  title: string
  department: string
  location: string
  type: string
  summary: string
  responsibilities: string[]
  requirements: string[]
  niceToHave: string[]
  statusNote: string
}

export interface HelpDoc {
  slug: string
  title: string
  category: 'For Guests' | 'For Hosts' | 'Payments & Plans' | 'Platform & Safety'
  summary: string
  sections: { heading: string; body: string[] }[]
}
