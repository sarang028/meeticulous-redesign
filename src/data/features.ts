import type { FeatureSpec } from '../types'

export const FEATURES_DATA: FeatureSpec[] = [
  {
    slug: 'online-scheduling',
    name: 'Online Scheduling',
    shortLabel: 'Scheduling',
    tagline: 'Clients pick an open slot in seconds—never over a 12-message WhatsApp thread.',
    summary:
      'Publish real-time availability synced with your Google Calendar. Guests choose a date and time in IST, verify with a quick OTP, and confirm without creating a password.',
    highlights: [
      'Real-time slot calculation combining working hours, buffers, and busy calendar events',
      'Instant confirmation for free discovery calls or immediate lock upon payment',
      'Built-in lead time and daily booking cap support (Pro) so days stay calm',
      'No guest password needed—phone OTP and email verification built in',
    ],
    workflowSteps: [
      { title: 'Set working hours once', detail: 'Define your weekly schedule, lunch breaks, and vacation dates.' },
      { title: 'Guests pick from live slots', detail: 'Only conflict-free times appear on your public booking page.' },
      { title: 'Calendar & Meet link auto-created', detail: 'Confirmed bookings write straight to Google Calendar with a Meet link.' },
    ],
    planAvailability: 'Starter & Pro',
    faqs: [
      {
        q: 'Can two guests ever book the same time slot?',
        a: 'No. Slots lock during checkout and verified Google Calendar events automatically block busy periods.',
      },
      {
        q: 'What time zone are booking slots shown in?',
        a: 'Slots display clearly in the host’s configured time zone—typically India Standard Time (IST)—so there is no confusion.',
      },
    ],
  },
  {
    slug: 'payments',
    name: 'Upfront UPI & Razorpay Payments',
    shortLabel: 'Payments',
    tagline: 'Get paid at the moment of booking—not after three awkward follow-ups.',
    summary:
      'Accept UPI (PhonePe, Google Pay, Paytm), cards, and netbanking seamlessly through Razorpay. Keep 100% of your appointment price from Meeticulous on Pro (0% platform commission).',
    highlights: [
      '0% Meeticulous platform commission on appointments on the Pro plan (9% on Starter)',
      'Automatic payouts via Razorpay Route 24 hours after the session completes',
      'Transparent ₹10 flat guest Platform Fee (GST included) on appointments ₹300 and above',
      'GST-compliant tax invoices (CGST/SGST or IGST) and TDS/TCS statements generated automatically',
    ],
    workflowSteps: [
      { title: 'Client selects service & slot', detail: 'Service price in ₹ and any ₹10 platform fee appear clearly upfront.' },
      { title: 'Instant UPI or card checkout', detail: 'Powered by RBI-regulated Razorpay—no custom gateway keys required.' },
      { title: 'Automatic bank settlement', detail: 'After KYC activation, earnings settle automatically to your bank account.' },
    ],
    planAvailability: 'Starter & Pro',
    faqs: [
      {
        q: 'Do I need my own Razorpay merchant account?',
        a: 'No. Meeticulous handles the checkout flow and routes payouts automatically to your verified bank account via Razorpay Route.',
      },
      {
        q: 'What is the refund policy if a guest cancels?',
        a: '24+ hours before session: 100% of service price refunded automatically; 6–24 hours: 50%; under 6 hours: no refund (host cancellation always refunds 100% including Platform Fee).',
      },
    ],
  },
  {
    slug: 'analytics',
    name: 'Analytics & Creator Intelligence',
    shortLabel: 'Analytics',
    tagline: 'See revenue, booking momentum, and repeat client cohorts without spreadsheets.',
    summary:
      'Track total bookings, completed vs upcoming sessions, conversion rate, and net payouts in real time—plus Creator Intelligence forecasts and win-back prompts on Pro.',
    highlights: [
      'Monthly & weekly revenue trends with clear commission vs payout visibility',
      'Commission tracker on Starter showing exactly when Pro saves you money (~₹1,110/mo break-even)',
      'Cohort retention, audience signals, and win-back nudges in Creator Intelligence (Pro)',
      'Exportable earnings and TDS/TCS records for hassle-free tax filing',
    ],
    workflowSteps: [
      { title: 'Every booking logs automatically', detail: 'Status transitions from Confirmed to Completed seamlessly.' },
      { title: 'Filter by week, month, or quarter', detail: 'Compare service performance across consultations, audits, and products.' },
      { title: 'Act on rebook & pricing insights', detail: 'Spot your highest-converting slots and re-engage past clients.' },
    ],
    planAvailability: 'Pro & Starter (limited)',
    faqs: [
      {
        q: 'Is sample data clearly marked in this redesign?',
        a: 'Yes. All interactive dashboard metrics in this concept showcase are clearly labeled as illustrative sample data.',
      },
      {
        q: 'How does Meeticulous help me decide between Starter and Pro?',
        a: 'Your dashboard tracks exact Starter commissions paid so upgrading to Pro is a clear mathematical decision.',
      },
    ],
  },
  {
    slug: 'notifications',
    name: 'Automated Reminders & Alerts',
    shortLabel: 'Reminders',
    tagline: 'Eliminate manual reminder texts and cut preventable no-shows dramatically.',
    summary:
      'Automatic confirmations, 24-hour reminders, and 1-hour nudges go out over email and WhatsApp—keeping both hosts and guests aligned before every session.',
    highlights: [
      'Instant booking confirmation, reschedule, and cancellation notices via email & WhatsApp',
      'Timed 24-hour and 1-hour pre-session reminders reduce forgotten appointments',
      'WhatsApp reminders included free for 60 days on Starter, and always on Pro',
      'Day-3 and Day-21 automated rebooking nudges bring past clients back',
    ],
    workflowSteps: [
      { title: 'Instant confirmation at checkout', detail: 'Guest receives slot time, Google Meet link or clinic address, and receipt.' },
      { title: '24-hour heads-up', detail: 'Automated email & WhatsApp reminder lets guests plan ahead.' },
      { title: '1-hour final nudge', detail: 'Direct join link delivered right before the session starts.' },
    ],
    planAvailability: 'Starter & Pro',
    faqs: [
      {
        q: 'Do free discovery calls also get reminders?',
        a: 'Yes. Both free and paid confirmed appointments receive automatic 24-hour and 1-hour reminders.',
      },
      {
        q: 'Are WhatsApp notifications sent even on Starter?',
        a: 'Starter includes WhatsApp reminders free for 60 days from your first booking, then continues with unlimited email reminders (always WhatsApp on Pro).',
      },
    ],
  },
  {
    slug: 'booking-pages',
    name: 'Personal Booking Pages',
    shortLabel: 'Booking Pages',
    tagline: 'One memorable link—meeticulous.com/your-name—that books, bills, and builds trust.',
    summary:
      'Turn Instagram bios, LinkedIn profiles, and WhatsApp auto-replies into a calm storefront featuring your services, digital products, bio, and verified badges.',
    highlights: [
      'Clean custom slug (meeticulous.com/your-name) live in under 3 minutes',
      'Custom theme palette (4 brand colours on Starter, 18 curated colours on Pro)',
      'Showcase 1:1 consultations, downloadable guides, courses, and memberships together',
      'Mobile-first guest flow that converts visitors without app downloads',
    ],
    workflowSteps: [
      { title: 'Claim your unique username', detail: '3–30 characters, clean URL ready for social bios and QR codes.' },
      { title: 'Add services & digital products', detail: 'Set durations, ₹ prices, and online/in-person options.' },
      { title: 'Brand & share everywhere', detail: 'Apply your theme colour, verify Google/LinkedIn badges, and share.' },
    ],
    planAvailability: 'Starter & Pro',
    faqs: [
      {
        q: 'Can I offer both online and in-person services on one page?',
        a: 'Yes. Each service can be configured as Online (auto Google Meet), In-person, or Both.',
      },
    ],
  },
  {
    slug: 'google-calendar',
    name: 'Two-Way Google Calendar Sync',
    shortLabel: 'Calendar Sync',
    tagline: 'Reads your busy events in real time and pushes confirmed bookings with Google Meet.',
    summary:
      'Connect your Google Calendar during onboarding or from your dashboard. Busy personal or work blocks immediately hide conflicting booking slots.',
    highlights: [
      'Two-way synchronization prevents accidental double-bookings across calendars',
      'Auto-generates unique Google Meet links for online appointments',
      'Reschedules and cancellations update your Google Calendar automatically',
      'One-click Google sign-in means zero extra passwords to manage',
    ],
    workflowSteps: [
      { title: 'Connect Google account', detail: 'Sign in with Google and grant calendar sync permissions.' },
      { title: 'Busy events block slots', detail: 'Personal meetings and clinic blocks stay private while removing overlap.' },
      { title: 'Bookings appear with Meet links', detail: 'Both host and guest receive matching calendar invites.' },
    ],
    planAvailability: 'Starter & Pro',
    faqs: [
      {
        q: 'Do guests see the titles of my personal Google Calendar events?',
        a: 'Never. Meeticulous only reads busy/free windows so conflicting times are hidden.',
      },
    ],
  },
  {
    slug: 'availability',
    name: 'Availability & Buffer Rules',
    shortLabel: 'Availability',
    tagline: 'Protect deep work and clinic prep time with buffers, lead times, and caps.',
    summary:
      'Stop back-to-back burnout. Configure exact working hours per weekday, grace-period buffers before or after sessions, minimum lead notice, and vacation blocks.',
    highlights: [
      'Before-and-after buffer minutes prevent sessions from running wall-to-wall',
      'Minimum lead-time notice prevents surprise last-minute bookings',
      'Vacation & holiday date blocking pauses bookings cleanly while you rest',
      'Per-day, per-week, and per-guest booking caps (Pro)',
    ],
    workflowSteps: [
      { title: 'Define weekly schedule', detail: 'Set morning and evening clinic or consulting blocks.' },
      { title: 'Add 10–15 min buffers', detail: 'Give yourself breathing room for notes between calls.' },
      { title: 'Set lead time & caps', detail: 'Require 4+ hours notice or cap daily discovery calls.' },
    ],
    planAvailability: 'Starter & Pro',
    faqs: [
      {
        q: 'Can I take a day off without deleting my weekly hours?',
        a: 'Yes. Add blocked or vacation dates anytime and those days automatically become unbookable.',
      },
    ],
  },
  {
    slug: 'digital-products',
    name: 'Digital Products & Courses',
    shortLabel: 'Digital Products',
    tagline: 'Sell guides, templates, video courses, and memberships right beside your 1:1 slots.',
    summary:
      'Package the frameworks you repeat on calls into downloadable kits, multi-lesson courses, or recurring memberships with all-inclusive commission and zero platform fee for guests.',
    highlights: [
      'Unlimited digital products, video courses, and discount coupons on both plans',
      'All-inclusive 6% rate on Pro (12% on Starter) covers Razorpay gateway fees & statutory taxes',
      'Guests pay ₹0 Platform Fee on digital products, courses, and memberships',
      'Instant file delivery after verified payment',
    ],
    workflowSteps: [
      { title: 'Upload guide, kit, or lessons', detail: 'Set your price in ₹ and write a crisp product description.' },
      { title: 'Attach to your booking page', detail: 'Guests discover your checklists and courses alongside 1:1 sessions.' },
      { title: 'Keep 94% on Pro (88% Starter)', detail: 'Gateway charges and taxes are covered inside the flat product rate.' },
    ],
    planAvailability: 'Starter & Pro',
    faqs: [
      {
        q: 'Why is digital product commission different from appointments?',
        a: 'On products, courses, and memberships, the 6% (Pro) / 12% (Starter) rate is everything-included—Meeticulous absorbs the gateway fee and taxes so you keep an exact 94% or 88%.',
      },
    ],
  },
  {
    slug: 'client-management',
    name: 'Client CRM & Rebooking Automation',
    shortLabel: 'Client CRM',
    tagline: 'Your client list builds itself from every booking—with notes and follow-up nudges.',
    summary:
      'Every guest booking automatically populates a clean client directory with session history, private host notes, CSV export, and Day-3 / Day-21 rebook reminders.',
    highlights: [
      'Automatic guest record creation on first booking—no manual spreadsheet entry',
      'Day-3 follow-up on both plans; Day-21 rebook automation on Pro',
      'Full client book, complete phone numbers, and export on Pro (50 recent clients on Starter)',
      'Guest phone numbers unlock 15 minutes before sessions on Starter for privacy',
    ],
    workflowSteps: [
      { title: 'Client completes first booking', detail: 'Profile, session count, and notes appear in your CRM.' },
      { title: 'Add private session notes', detail: 'Recall context before follow-up consultations.' },
      { title: 'Automate Day-3 & Day-21 nudges', detail: 'Turn one-time visitors into repeat retainers.' },
    ],
    planAvailability: 'Pro & Starter (limited)',
    faqs: [
      {
        q: 'What happens to my client records if I start on Starter?',
        a: 'Starter keeps your 50 most recent clients visible while tracking your true total; upgrading to Pro unlocks everyone forever plus export.',
      },
    ],
  },
  {
    slug: 'reviews',
    name: 'Verified Reviews & Host Badges',
    shortLabel: 'Reviews & Badges',
    tagline: 'Only clients who completed a booking can review—paired with verifiable host badges.',
    summary:
      'Build authentic credibility before a prospect books. Reviews unlock strictly after session completion, and verified hosts earn Google, LinkedIn, and Reliable Host badges.',
    highlights: [
      'Completion-gated reviews prevent spam or fabricated ratings',
      'Google Verified & LinkedIn Verified identity badges confirm real account ownership',
      'Reliable Host badge earned automatically at 25+ completed bookings & 0 host cancellations in 90 days',
      'Unlimited testimonials displayed cleanly on your public page',
    ],
    workflowSteps: [
      { title: 'Complete a scheduled session', detail: 'Status updates automatically after the appointment ends.' },
      { title: 'Guest submits verified review', detail: 'Feedback appears directly on your service and profile page.' },
      { title: 'Earn Reliable Host status', detail: 'Consistent delivery unlocks the gold shield badge.' },
    ],
    planAvailability: 'Starter & Pro',
    faqs: [
      {
        q: 'Can someone leave a review without actually booking?',
        a: 'No. Reviews are strictly unlocked only after a booking reaches Completed status.',
      },
    ],
  },
]

export const FEATURE_BY_SLUG = Object.fromEntries(
  FEATURES_DATA.map((f) => [f.slug, f]),
) as Record<FeatureSpec['slug'], FeatureSpec>
