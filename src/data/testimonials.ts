import type { FilterCategory, Testimonial } from '../types'

export const FILTER_CATEGORIES: FilterCategory[] = [
  'All Stories',
  'Bookings',
  'Payments',
  'Reminders',
  'Automation',
]

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'muktanjali-koche',
    name: 'Muktanjali Koche',
    role: 'Fashion designer',
    initials: 'MK',
    avatarTone: 'maroon',
    quote:
      'Automations, payments and reminders in one place. I finally stopped doing booking admin after work hours.',
    categories: ['Payments', 'Reminders', 'Automation'],
    benefitTags: [
      { label: 'All-in-One Admin', tone: 'maroon' },
      { label: 'Auto Reminders', tone: 'rose' },
      { label: 'Payments Included', tone: 'emerald' },
    ],
    isFeatured: true,
  },
  {
    id: 'pranav-kadoo',
    name: 'Pranav Kadoo',
    role: 'Architect',
    initials: 'PK',
    avatarTone: 'maroon',
    quote:
      'Clients book site-visit slots straight off my link and pay upfront. No more chasing dates over WhatsApp.',
    categories: ['Bookings', 'Payments'],
    benefitTags: [
      { label: 'Site-Visit Slots', tone: 'maroon' },
      { label: 'Upfront Payments', tone: 'emerald' },
    ],
  },
  {
    id: 'arjun-ravi',
    name: 'Arjun Ravi',
    role: 'Performance marketer',
    initials: 'AR',
    avatarTone: 'blush',
    quote:
      "Picked it because 0% commission — I charge for audits and Meeticulous doesn't take a cut of my work.",
    categories: ['Payments'],
    benefitTags: [
      { label: '0% Commission', tone: 'emerald' },
      { label: 'Paid Audits', tone: 'maroon' },
    ],
  },
  {
    id: 'ankit-madke',
    name: 'Ankit Madke',
    role: 'Host on Meeticulous',
    initials: 'AM',
    avatarTone: 'rose',
    quote:
      "Set up my booking page in one evening. Slots fill on their own and payment's sorted before the call.",
    categories: ['Bookings', 'Payments', 'Automation'],
    benefitTags: [
      { label: 'One-Evening Setup', tone: 'maroon' },
      { label: 'Pre-Call Payments', tone: 'emerald' },
    ],
  },
  {
    id: 'vinay-daware',
    name: 'Vinay Daware',
    role: 'Host on Meeticulous',
    initials: 'VD',
    avatarTone: 'emerald',
    quote:
      'Reminders go out automatically now. My no-shows have dropped and I barely touch the admin side.',
    categories: ['Reminders', 'Automation'],
    benefitTags: [
      { label: 'Auto Reminders', tone: 'rose' },
      { label: 'Fewer No-Shows', tone: 'emerald' },
    ],
  },
  {
    id: 'yukta-bawankar',
    name: 'Yukta Bawankar',
    role: 'Physiotherapist',
    initials: 'YB',
    avatarTone: 'rose',
    quote:
      'My patients forget appointments easily. The automatic reminder texts have honestly been a lifesaver.',
    categories: ['Reminders', 'Automation'],
    benefitTags: [
      { label: 'Automatic SMS Texts', tone: 'rose' },
      { label: 'Patient Attendance', tone: 'emerald' },
    ],
  },
  {
    id: 'eureka-coworking',
    name: 'Eureka CoWorking',
    role: 'Coworking space',
    initials: 'EC',
    avatarTone: 'maroon',
    quote:
      "People book cabins and desks themselves now. Half my day used to go in 'is a seat free at 4?' calls.",
    categories: ['Bookings', 'Automation'],
    benefitTags: [
      { label: 'Self-Serve Cabins', tone: 'maroon' },
      { label: 'Fewer Inquiry Calls', tone: 'emerald' },
    ],
  },
  {
    id: 'ragini-dhurve',
    name: 'Ragini Dhurve',
    role: 'Host on Meeticulous',
    initials: 'RD',
    avatarTone: 'blush',
    quote:
      'Simple to set up and my clients find it easy to book. Payments come in without any follow-up from me.',
    categories: ['Bookings', 'Payments'],
    benefitTags: [
      { label: 'Easy Client Booking', tone: 'maroon' },
      { label: 'Zero Payment Follow-Up', tone: 'emerald' },
    ],
  },
  {
    id: 'anshul-urkude',
    name: 'Anshul Urkude',
    role: 'Host on Meeticulous',
    initials: 'AU',
    avatarTone: 'emerald',
    quote:
      'Clean, fast, and does exactly what I need — booking and payment in one place, nothing extra to manage.',
    categories: ['Bookings', 'Payments'],
    benefitTags: [
      { label: 'Booking + Payment', tone: 'emerald' },
      { label: 'Clean & Fast', tone: 'neutral' },
    ],
  },
  {
    id: 'atish-gupta',
    name: 'Atish Gupta',
    role: 'Host on Meeticulous',
    initials: 'AG',
    avatarTone: 'maroon',
    quote:
      'Since moving to Meeticulous, scheduling just runs in the background. Hours back every week that used to go into coordinating slots by hand.',
    categories: ['Bookings', 'Automation'],
    benefitTags: [
      { label: 'Background Scheduling', tone: 'maroon' },
      { label: 'Hours Saved Weekly', tone: 'emerald' },
    ],
  },
  {
    id: 'tanishka-chadha',
    name: 'Tanishka Chadha',
    role: 'Host on Meeticulous',
    initials: 'TC',
    avatarTone: 'rose',
    quote:
      'My clients love how easy it is to pick a slot and pay in one go. Proud to run my bookings on a Made-in-India tool.',
    categories: ['Bookings', 'Payments'],
    benefitTags: [
      { label: 'One-Step Checkout', tone: 'emerald' },
      { label: 'Made in India', tone: 'rose' },
    ],
  },
  {
    id: 'sakshi-chore',
    name: 'Sakshi Chore',
    role: 'Host on Meeticulous',
    initials: 'SC',
    avatarTone: 'emerald',
    quote:
      'The booking link looks professional and the whole flow just works. Setup took minutes, not a weekend.',
    categories: ['Bookings'],
    benefitTags: [
      { label: 'Minutes to Setup', tone: 'maroon' },
      { label: 'Professional Link', tone: 'neutral' },
    ],
  },
  {
    id: 'gabbarsays',
    name: 'gabbarsays',
    role: 'Host on Meeticulous',
    initials: 'GS',
    avatarTone: 'maroon',
    quote: 'My booking page is live!',
    categories: ['Bookings'],
    benefitTags: [{ label: 'Live Booking Page', tone: 'maroon' }],
    isQuickWin: true,
  },
  {
    id: 'samikshathamke',
    name: 'samikshathamke',
    role: 'Host on Meeticulous',
    initials: 'ST',
    avatarTone: 'rose',
    quote: 'No more no-shows.',
    categories: ['Reminders'],
    benefitTags: [{ label: 'Zero No-Shows', tone: 'rose' }],
    isQuickWin: true,
  },
  {
    id: 'prajwalgajbhiye',
    name: 'prajwalgajbhiye',
    role: 'Host on Meeticulous',
    initials: 'PG',
    avatarTone: 'blush',
    quote: 'Everything in one place.',
    categories: ['Automation'],
    benefitTags: [{ label: 'Unified Workflow', tone: 'maroon' }],
    isQuickWin: true,
  },
  {
    id: 'surajkokate',
    name: 'surajkokate',
    role: 'Host on Meeticulous',
    initials: 'SK',
    avatarTone: 'emerald',
    quote: 'Slots fill. Payment sorted.',
    categories: ['Bookings', 'Payments'],
    benefitTags: [
      { label: 'Auto-Filled Slots', tone: 'maroon' },
      { label: 'Payments Sorted', tone: 'emerald' },
    ],
    isQuickWin: true,
  },
]
