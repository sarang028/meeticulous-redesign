import type { IndustrySpec } from '../types'

export const INDUSTRIES_DATA: IndustrySpec[] = [
  {
    slug: 'dentists',
    name: 'Dentists & Dental Clinics',
    category: 'Medical Specialists',
    featured: true,
    headline: 'Keep chairs full and reception phones quiet.',
    problem:
      'Front-desk staff spend hours confirming routine checkups, hygiene visits, and root-canal follow-ups while last-minute no-shows leave costly chair time empty.',
    benefit:
      'Patients pick open consultation slots online, pay an upfront booking fee via UPI, and receive automatic 24-hour and 1-hour WhatsApp reminders.',
    image: '/images/industries/dentist.jpg',
    imageAlt: 'Indian dentist smiling while consulting a patient in a warm sunlit clinic',
    sampleSlots: ['10:00 AM · New Patient Checkup', '11:30 AM · Scaling & Polish', '04:15 PM · Aligners Consult'],
    sampleService: {
      title: 'Dental Consultation & Assessment',
      duration: '30 min',
      price: 500,
      mode: 'In-person Clinic',
    },
    challenges: [
      {
        title: 'Chair gaps from unconfirmed patients',
        detail: 'Without advance commitment or timely reminders, 15–25% of routine appointments go unattended.',
      },
      {
        title: 'Phone tag during active procedures',
        detail: 'Reception and clinical staff get interrupted mid-treatment just to check tomorrow’s open slots.',
      },
      {
        title: 'Manual hygiene & follow-up recalls',
        detail: 'Six-month follow-ups get forgotten unless patient records and rebook nudges run automatically.',
      },
    ],
    workflow: [
      { step: 'Publish consultation & treatment slots', detail: 'Separate 20-min checkups from 45-min procedures with clean buffers.' },
      { step: 'Collect upfront booking deposits via UPI', detail: 'Verify patient intent before holding prime evening chair times.' },
      { step: 'Send 24h & 1h WhatsApp reminders', detail: 'Patients arrive on time with clinic directions and zero manual calls.' },
    ],
    faqs: [
      {
        q: 'Can patients book in-clinic dental visits without creating a password?',
        a: 'Yes. Patients simply enter their name and phone number, confirm via OTP, and pay via UPI or card.',
      },
      {
        q: 'How do buffer times help dental practices?',
        a: 'Automatic 10–15 minute buffers between bookings give your team time to sterilize operatories without overlap.',
      },
    ],
  },
  {
    slug: 'business-consultant',
    name: 'Business Consultants',
    category: 'Advisory & Firms',
    featured: true,
    headline: 'Turn discovery requests into paid strategy sessions.',
    problem:
      'Prospects ask to "hop on a quick call" over LinkedIn and WhatsApp, dragging out calendar back-and-forth and unpaid advisory sessions.',
    benefit:
      'Share one booking link that separates 15-minute discovery intros from paid 60-minute strategy teardowns with automatic Google Meet links.',
    image: '/images/industries/consultant.jpg',
    imageAlt: 'Indian business consultant speaking with a client over a tablet and notebook',
    sampleSlots: ['11:00 AM · Paid Growth Audit', '02:30 PM · GTM Strategy Call', '05:00 PM · Discovery Intro'],
    sampleService: {
      title: '60-Min Business Strategy Teardown',
      duration: '60 min',
      price: 2500,
      mode: 'Google Meet',
    },
    challenges: [
      {
        title: 'Unpaid "pick your brain" requests',
        detail: 'Free advice calls consume prime calendar hours when there is no structured paid consultation tier.',
      },
      {
        title: 'Chasing retainers & invoices after calls',
        detail: 'Sending bank details manually after a session delays payouts and creates awkward follow-ups.',
      },
      {
        title: 'Double-booked client workshops',
        detail: 'Managing multiple calendars manually risks overlapping board calls and discovery intros.',
      },
    ],
    workflow: [
      { step: 'Offer tiered 1:1 sessions', detail: 'Limit free discovery intros and monetize deep-dive strategy workshops.' },
      { step: 'Sync Google Calendar two-way', detail: 'Existing board meetings and focus blocks hide automatically.' },
      { step: 'Keep 100% on Pro (0% commission)', detail: 'Flat ₹1,199/yr Pro keeps every consultation rupee yours minus gateway fees.' },
    ],
    faqs: [
      {
        q: 'Can I cap how many free discovery calls get booked each week?',
        a: 'Yes. Pro supports per-day, per-week, and per-guest booking caps alongside free service limits.',
      },
      {
        q: 'Do clients receive GST-compliant invoices?',
        a: 'Meeticulous issues proper GST invoices for platform commissions and plans, and supports GSTIN capture at checkout.',
      },
    ],
  },
  {
    slug: 'coaches',
    name: 'Coaches & Mentors',
    category: 'Creators & Educators',
    featured: true,
    headline: 'Spend energy coaching—not coordinating calendars.',
    problem:
      'Career, executive, and life coaches lose momentum chasing reschedules in DMs and manually sending Google Meet links before every session.',
    benefit:
      'Guests book 1:1 coaching, buy downloadable playbooks, and reschedule themselves (on Pro) from one calm personal storefront.',
    image: '/images/industries/coach.jpg',
    imageAlt: 'Indian coach guiding a calm one-on-one session in a sunlit studio',
    sampleSlots: ['09:30 AM · Executive Coaching', '03:00 PM · Portfolio Review', '06:30 PM · Career Clarity'],
    sampleService: {
      title: '1:1 Career & Leadership Coaching',
      duration: '45 min',
      price: 1499,
      mode: 'Google Meet',
    },
    challenges: [
      {
        title: 'DM-to-booking drop-off',
        detail: 'Interested followers cool off when they have to wait hours for you to reply with available slots.',
      },
      {
        title: 'Manual rescheduling overhead',
        detail: 'One client travel conflict creates four rounds of messages to find a replacement slot.',
      },
      {
        title: 'No place for guides alongside calls',
        detail: 'Frameworks shared verbally on calls can become digital products sold right on your profile.',
      },
    ],
    workflow: [
      { step: 'Turn your link-in-bio into a storefront', detail: 'Combine 1:1 sessions, guides, and courses under one URL.' },
      { step: 'Let clients self-reschedule on Pro', detail: 'First reschedule is free; both sides get instant calendar updates.' },
      { step: 'Automate Day-3 & Day-21 rebooks', detail: 'Keep coaching clients progressing across follow-up milestones.' },
    ],
    faqs: [
      {
        q: 'Can I sell templates and video courses alongside coaching sessions?',
        a: 'Yes. Both Starter and Pro allow unlimited digital products and video courses right on your profile.',
      },
    ],
  },
  {
    slug: 'doctors',
    name: 'General Physicians & Clinics',
    category: 'Medical Specialists',
    headline: 'Predictable OPD slots with zero waiting-room chaos.',
    problem:
      'Walk-in uncertainty and WhatsApp message queues overload clinic reception and frustrate patients waiting past their slot.',
    benefit:
      'Offer structured online tele-consults and in-clinic OPD slots with automated reminders and instant UPI pre-payment.',
    image: '/images/industries/doctor.jpg',
    imageAlt: 'Indian physician with stethoscope consulting attentively in a bright room',
    sampleSlots: ['10:15 AM · OPD Consultation', '12:00 PM · Video Follow-up', '05:30 PM · Preventive Review'],
    sampleService: {
      title: 'OPD or Video Consultation',
      duration: '20 min',
      price: 600,
      mode: 'Online or In-person',
    },
    challenges: [
      {
        title: 'Crowded waiting rooms',
        detail: 'Unscheduled arrivals create bottlenecks when patients have no fixed arrival window.',
      },
      {
        title: 'Unpaid tele-consultation requests',
        detail: 'Patients message reports on WhatsApp expecting free follow-ups without booking a slot.',
      },
    ],
    workflow: [
      { step: 'Separate OPD & video consult hours', detail: 'Assign morning clinic slots and afternoon Google Meet follow-ups.' },
      { step: 'Require OTP & upfront fee', detail: 'Confirmed consultations arrive with patient notes and verified contact.' },
      { step: 'Automate clinic reminders', detail: '24h and 1h notifications keep OPD schedules running smoothly.' },
    ],
    faqs: [
      {
        q: 'Does Meeticulous support both in-person clinic visits and online video calls?',
        a: 'Yes. Each service lets you choose Online (auto Google Meet), In-person, or Both.',
      },
    ],
  },
  {
    slug: 'chartered-accountants',
    name: 'Chartered Accountants',
    category: 'Advisory & Firms',
    headline: 'Structured tax & compliance consults without ICAI friction.',
    problem:
      'Clients call unannounced during peak filing weeks expecting immediate GST or ITR guidance without sharing documents first.',
    benefit:
      'Direct every tax review, incorporation consult, and audit call through a calm booking link with upfront fee collection.',
    image: '/images/industries/ca-lawyer.jpg',
    imageAlt: 'Indian chartered accountant reviewing financial documents on laptop in warm office',
    sampleSlots: ['10:30 AM · GST Advisory', '01:00 PM · ITR Review', '04:00 PM · Startup Compliance'],
    sampleService: {
      title: 'Tax & Compliance Consultation',
      duration: '30 min',
      price: 1500,
      mode: 'Google Meet',
    },
    challenges: [
      {
        title: 'Peak-season interruption fatigue',
        detail: 'Unscheduled calls disrupt deep audit and return-filing work.',
      },
      {
        title: 'Unbilled ad-hoc advisory',
        detail: 'Short advisory chats often go uninvoiced when payment isn’t collected upfront.',
      },
    ],
    workflow: [
      { step: 'Gate filing slots behind intake notes', detail: 'Ask clients to summarize their query during checkout.' },
      { step: 'Collect advisory fees upfront', detail: 'Razorpay handles UPI, netbanking, and GST-ready receipts.' },
      { step: 'Protect deep-work blocks', detail: 'Two-way Google Calendar sync blocks audit hours automatically.' },
    ],
    faqs: [
      {
        q: 'Are consultation invoices GST-compliant?',
        a: 'Yes. Optional buyer GSTIN is captured at checkout and Meeticulous issues proper GST invoices for platform fees and plans.',
      },
    ],
  },
  {
    slug: 'architects',
    name: 'Architects & Interior Designers',
    category: 'Advisory & Firms',
    headline: 'Monetize initial site visits and concept reviews.',
    problem:
      'Prospective homeowners request free on-site visits across the city only to ghost after getting free layout ideas.',
    benefit:
      'Charge a serious site-visit or layout consultation fee upfront so every meeting moves real projects forward.',
    image: '/images/industries/architect.jpg',
    imageAlt: 'Indian architect examining floor-plan drawings and material samples at oak desk',
    sampleSlots: ['10:00 AM · Paid Site Visit', '02:00 PM · Floor-Plan Review', '04:30 PM · Material Consult'],
    sampleService: {
      title: 'Initial Site Visit & Feasibility Brief',
      duration: '60 min',
      price: 2000,
      mode: 'In-person',
    },
    challenges: [
      {
        title: 'Unqualified free site visits',
        detail: 'Travel time across traffic eats studio hours when site visits carry no booking commitment.',
      },
      {
        title: 'Scattered WhatsApp scheduling',
        detail: 'Coordinating couple and contractor availability manually wastes evenings.',
      },
    ],
    workflow: [
      { step: 'List paid site visits & virtual audits', detail: 'Separate on-site feasibility checks from 30-min Zoom layout reviews.' },
      { step: 'Add travel buffer time', detail: 'Automatic 30–60 min buffers prevent back-to-back cross-city visits.' },
      { step: 'Sell layout checklists', detail: 'Offer renovation budget sheets as digital products on the same page.' },
    ],
    faqs: [
      {
        q: 'Can I add extra travel buffers before and after site visits?',
        a: 'Yes. Configure custom buffer minutes before or after any service in your Availability settings.',
      },
    ],
  },
  {
    slug: 'lawyers',
    name: 'Lawyers & Legal Advisors',
    category: 'Advisory & Firms',
    headline: 'Professional legal consultations with clear scope and pre-payment.',
    problem:
      'Clients expect free legal opinions over phone calls and arrive unprepared without case summaries.',
    benefit:
      'Collect consultation fees upfront, gather case context in booking notes, and maintain verifiable client records.',
    image: '/images/industries/ca-lawyer.jpg',
    imageAlt: 'Indian legal advisor reviewing case documents in a refined sunlit office',
    sampleSlots: ['11:30 AM · Contract Review', '03:30 PM · Legal Notice Consult', '05:30 PM · Property Advisory'],
    sampleService: {
      title: 'Initial Legal Consultation',
      duration: '30 min',
      price: 1999,
      mode: 'Online or In-person',
    },
    challenges: [
      {
        title: 'Uncompensated initial calls',
        detail: 'Informal phone inquiries consume hours without converting into formal retainers.',
      },
    ],
    workflow: [
      { step: 'Publish clear practice-area slots', detail: 'State duration, fee, and online/chamber mode clearly.' },
      { step: 'Collect client notes before the call', detail: 'Arrive briefed on contract or dispute timelines.' },
      { step: 'Keep privacy-first records', detail: 'Guest numbers and history stay organized in your Pro Client CRM.' },
    ],
    faqs: [
      {
        q: 'Can I keep my personal mobile number private until the session?',
        a: 'Yes. Meet links and booking confirmations handle communication without exposing personal numbers publicly.',
      },
    ],
  },
  {
    slug: 'physiotherapists',
    name: 'Physiotherapists',
    category: 'Medical Specialists',
    headline: 'Keep rehab plans consistent from first assessment to recovery.',
    problem:
      'Patients skip mid-week rehab sessions when appointments aren’t pre-booked or reminded ahead of time.',
    benefit:
      'Automated 24-hour and 1-hour WhatsApp nudges plus Day-3 and Day-21 follow-ups keep recovery schedules on track.',
    image: '/images/industries/physiotherapist.jpg',
    imageAlt: 'Indian physiotherapist guiding a patient shoulder assessment in a sunlit studio',
    sampleSlots: ['08:30 AM · Post-Op Mobility', '11:00 AM · Sports Injury Assessment', '05:00 PM · Ergonomic Rehab'],
    sampleService: {
      title: 'Physiotherapy Assessment & Session',
      duration: '45 min',
      price: 800,
      mode: 'In-person',
    },
    challenges: [
      {
        title: 'Dropped treatment plans',
        detail: 'Patients feel slightly better after two visits and forget to book follow-up mobility sessions.',
      },
    ],
    workflow: [
      { step: 'Offer 45-min clinic & home-care slots', detail: 'Set clear session lengths and recovery buffers.' },
      { step: 'Enable WhatsApp reminders', detail: 'Patients receive punctual alerts before morning and evening slots.' },
      { step: 'Trigger Day-3 / Day-21 rebook nudges', detail: 'Prompt follow-up mobility checks automatically.' },
    ],
    faqs: [
      {
        q: 'Do patients get reminders automatically?',
        a: 'Yes—24 hours and 1 hour before every confirmed appointment via email and WhatsApp.',
      },
    ],
  },
  {
    slug: 'yoga-instructors',
    name: 'Yoga & Fitness Instructors',
    category: 'Health & Wellness',
    headline: 'Fill private 1:1 sessions and sell practice guides in one link.',
    problem:
      'Coordinating morning IST slots and chasing monthly UPI screenshots in WhatsApp groups takes the calm out of teaching.',
    benefit:
      'Publish live morning and evening availability, accept UPI at checkout, and sell video routines alongside 1:1 sessions.',
    image: '/images/industries/yoga-fitness.jpg',
    imageAlt: 'Indian yoga instructor demonstrating seated posture on a mat in sunlit studio',
    sampleSlots: ['06:30 AM · Morning Vinyasa 1:1', '07:45 AM · Pranayama & Mobility', '06:00 PM · Evening Reset'],
    sampleService: {
      title: '1:1 Personal Yoga & Mobility Session',
      duration: '60 min',
      price: 750,
      mode: 'Google Meet',
    },
    challenges: [
      {
        title: 'Chasing payment screenshots on WhatsApp',
        detail: 'Manual reconciliation steals quiet morning prep time before classes start.',
      },
    ],
    workflow: [
      { step: 'Set early morning & evening IST windows', detail: 'Avoid mid-day bookings automatically.' },
      { step: 'Automate UPI & Google Meet links', detail: 'Every paid slot includes its own Meet link.' },
      { step: 'Add digital posture guides', detail: 'Keep 94% of product sales on Pro with zero guest platform fee.' },
    ],
    faqs: [
      {
        q: 'Can I restrict bookings only to 6–9 AM and 5–8 PM?',
        a: 'Yes. Availability rules let you split morning and evening windows for every day of the week.',
      },
    ],
  },
  {
    slug: 'freelancers',
    name: 'Freelancers & Independent Creators',
    category: 'Creators & Educators',
    headline: 'Monetize audits, code reviews, and portfolio critiques effortlessly.',
    problem:
      'Designers, developers, and marketers answer endless DMs for free feedback instead of routing inquiries to paid micro-sessions.',
    benefit:
      'Put one clean Meeticulous link in your bio so clients book a 30-min audit, pay upfront, and leave verified reviews.',
    image: '/images/industries/freelancer-creator.jpg',
    imageAlt: 'Young Indian creator working on laptop at a sunlit minimalist desk',
    sampleSlots: ['12:00 PM · Portfolio Teardown', '03:00 PM · Code & UX Audit', '07:00 PM · Sprint Consult'],
    sampleService: {
      title: '1:1 Portfolio & Funnel Audit',
      duration: '30 min',
      price: 699,
      mode: 'Google Meet',
    },
    challenges: [
      {
        title: 'Free advice DMs that never convert',
        detail: 'Without a clear micro-product or paid call link, followers ask for free 45-minute feedback.',
      },
    ],
    workflow: [
      { step: 'Launch in 3 minutes on Starter', detail: 'Zero monthly cost to start taking real UPI bookings.' },
      { step: 'Sell UI kits & checklists alongside calls', detail: 'Pair 1:1 reviews with downloadable templates.' },
      { step: 'Upgrade to Pro at ₹1,110+/mo bookings', detail: 'Drop appointment commission straight to 0%.' },
    ],
    faqs: [
      {
        q: 'What is the minimum price for a paid service?',
        a: 'Paid services start at ₹100, and you can also offer up to 2 free discovery services on Starter (unlimited on Pro).',
      },
    ],
  },
  {
    slug: 'coworking-spaces',
    name: 'Coworking Spaces & Venues',
    category: 'Venues & Experiences',
    headline: 'Self-serve cabin, studio, and conference room bookings.',
    problem:
      'Community managers spend half the day answering "is a meeting cabin free at 4 PM?" calls and manually tracking hourly payments.',
    benefit:
      'Let members and guests check live room availability, book hourly slots, and pay upfront via UPI without calling reception.',
    image: '/images/industries/coworking-venue.jpg',
    imageAlt: 'Modern Indian coworking meeting cabin with glass partition and warm daylight',
    sampleSlots: ['10:00 AM · 4-Seat Glass Cabin', '02:00 PM · Podcast & Shoot Room', '04:00 PM · Boardroom Hour'],
    sampleService: {
      title: 'Private Meeting Cabin (1 Hour)',
      duration: '60 min',
      price: 499,
      mode: 'In-person',
    },
    challenges: [
      {
        title: 'Constant availability inquiry calls',
        detail: 'Reception gets flooded with last-minute room requests over phone and WhatsApp.',
      },
    ],
    workflow: [
      { step: 'List cabins, desks, or studio hours', detail: 'Show transparent hourly pricing and room capacity.' },
      { step: 'Prevent overlapping reservations', detail: 'Confirmed bookings lock the room immediately.' },
      { step: 'Add turnover buffers', detail: 'Hold 15 minutes between guests for quick room reset.' },
    ],
    faqs: [
      {
        q: 'Can coworking hosts add buffers between room bookings?',
        a: 'Yes. Built-in buffer time ensures 10–15 minutes between bookings for tidy-up.',
      },
    ],
  },
  {
    slug: 'dermatologists',
    name: 'Dermatologists',
    category: 'Medical Specialists',
    headline: 'Calm skincare consultations with timely follow-ups.',
    problem:
      'Skin consultations require clear scheduling windows and predictable follow-ups after 3-week treatment cycles.',
    benefit:
      'Pair online skin assessments and clinic visits with automated Day-21 rebook nudges on Pro.',
    image: '/images/industries/doctor.jpg',
    imageAlt: 'Indian skin and medical specialist consulting with a patient in a bright clinic',
    sampleSlots: ['10:30 AM · Acne & Skin Assessment', '01:00 PM · Video Follow-up', '04:30 PM · Hair Consultation'],
    sampleService: {
      title: 'Dermatology Consultation',
      duration: '20 min',
      price: 800,
      mode: 'Online or In-person',
    },
    challenges: [
      {
        title: 'Missed 3-week follow-up check-ins',
        detail: 'Patients forget treatment reviews unless nudged around Day 21.',
      },
    ],
    workflow: [
      { step: 'Configure clinic & tele-consult services', detail: 'Collect upfront fees and symptom notes.' },
      { step: 'Send automated reminders', detail: 'Reduce late arrivals with 24h and 1h alerts.' },
      { step: 'Re-engage via Day-21 automation', detail: 'Remind patients smoothly when it is time for review.' },
    ],
    faqs: [
      {
        q: 'Can patients add skin history notes while booking?',
        a: 'Yes. Every guest booking includes a Notes field visible directly in your dashboard.',
      },
    ],
  },
  {
    slug: 'tutors',
    name: 'Tutors & Educators',
    category: 'Creators & Educators',
    headline: 'Structured 1:1 doubt-clearing, test reviews, and study kits.',
    problem:
      'Coordinating student time slots and collecting session fees manually eats evening teaching hours.',
    benefit:
      'Students or parents pick open slots, pay via UPI in seconds, and receive instant Google Meet links and notes.',
    image: '/images/industries/coach.jpg',
    imageAlt: 'Indian educator mentoring a student in a warm sunlit room',
    sampleSlots: ['04:00 PM · 1:1 Doubt Clearing', '05:30 PM · Mock Test Review', '07:00 PM · Language Coaching'],
    sampleService: {
      title: '1:1 Doubt Solving & Mentorship',
      duration: '45 min',
      price: 499,
      mode: 'Google Meet',
    },
    challenges: [
      {
        title: 'Unpaid trial classes & no-shows',
        detail: 'Free trial bookings often have high drop-off without OTP verification and reminders.',
      },
    ],
    workflow: [
      { step: 'Set after-school & weekend hours', detail: 'Keep mornings blocked for preparation.' },
      { step: 'Verify students via OTP', detail: 'Only real verified requests reserve your teaching slot.' },
      { step: 'Sell study notes & trackers', detail: 'Offer downloadable PDFs alongside live sessions.' },
    ],
    faqs: [
      {
        q: 'Can students book without creating an account first?',
        a: 'Yes. A guest account is created automatically via OTP during their first booking.',
      },
    ],
  },
  {
    slug: 'salon',
    name: 'Salons & Wellness Spas',
    category: 'Health & Wellness',
    headline: 'Effortless beauty, grooming, and spa appointments.',
    problem:
      'Weekend peak hours collapse into double bookings when appointments arrive over phone calls and Instagram DMs.',
    benefit:
      'Display clear treatment durations, lock slots with advance UPI deposits, and send automatic WhatsApp reminders.',
    image: '/images/industries/yoga-fitness.jpg',
    imageAlt: 'Warm Indian wellness and studio space in soft morning light',
    sampleSlots: ['11:00 AM · Hair Styling & Care', '02:30 PM · Facial Ritual', '05:00 PM · Bridal Consult'],
    sampleService: {
      title: 'Signature Salon & Styling Session',
      duration: '60 min',
      price: 1200,
      mode: 'In-person',
    },
    challenges: [
      {
        title: 'Weekend peak-hour no-shows',
        detail: 'Empty Saturday chairs hurt revenue when clients book casually without advance deposits.',
      },
    ],
    workflow: [
      { step: 'List services with true durations', detail: 'Prevent overlapping treatments with automated buffers.' },
      { step: 'Secure prime weekend slots with UPI', detail: 'Upfront deposits protect Saturday and Sunday capacity.' },
      { step: 'Automate WhatsApp reminders', detail: 'Clients get timely reminders before arriving.' },
    ],
    faqs: [
      {
        q: 'Can clients book multiple services on the same day?',
        a: 'Yes, clients can book back-to-back non-overlapping slots cleanly.',
      },
    ],
  },
  {
    slug: 'photographers',
    name: 'Photographers & Studios',
    category: 'Creators & Educators',
    headline: 'Book portrait shoots and studio rentals with deposits sorted.',
    problem:
      'Clients hold weekend shoot dates verbally over WhatsApp and cancel days before without any booking deposit.',
    benefit:
      'Lock shoot dates with instant UPI advance payments, automated location details, and clear reschedule rules.',
    image: '/images/industries/architect.jpg',
    imageAlt: 'Indian creative studio workspace with natural lighting and warm wood',
    sampleSlots: ['09:00 AM · Morning Portrait Session', '01:00 PM · Brand Headshots', '04:30 PM · Golden Hour Shoot'],
    sampleService: {
      title: 'Editorial Portrait & Headshot Session',
      duration: '60 min',
      price: 2999,
      mode: 'In-person',
    },
    challenges: [
      {
        title: 'Tentative shoot dates that block paying clients',
        detail: 'Soft holds waste prime weekend light unless confirmed with advance payment.',
      },
    ],
    workflow: [
      { step: 'Publish shoot packages & studio slots', detail: 'Include session length and deliverables upfront.' },
      { step: 'Require advance UPI deposit', detail: 'Eliminate soft-hold ghosting.' },
      { step: 'Apply transparent refund rules', detail: 'Automated 24h / 6h cancellation rules protect your calendar.' },
    ],
    faqs: [
      {
        q: 'What happens if a client cancels less than 6 hours before a shoot?',
        a: 'Under the standard policy, cancellations under 6 hours carry no refund, protecting your booked studio window.',
      },
    ],
  },
]

// Additional sitemap professions mapped cleanly with dedicated titles & context
export const EXTRA_PROFESSIONS: { slug: string; name: string; category: IndustrySpec['category']; baseSlug: string; summary: string }[] = [
  { slug: 'pediatricians', name: 'Pediatricians', category: 'Medical Specialists', baseSlug: 'doctors', summary: 'Calm vaccination, newborn checkup, and parent tele-consult slots with zero waiting-room friction.' },
  { slug: 'gynecologists', name: 'Gynecologists', category: 'Medical Specialists', baseSlug: 'doctors', summary: 'Private, well-spaced clinic and online follow-up appointments with automated reminders.' },
  { slug: 'ent-specialists', name: 'ENT Specialists', category: 'Medical Specialists', baseSlug: 'doctors', summary: 'Organized OPD time slots and upfront fee collection for ENT evaluations.' },
  { slug: 'ophthalmologists', name: 'Ophthalmologists', category: 'Medical Specialists', baseSlug: 'doctors', summary: 'Dedicated eye checkup and post-procedure follow-up slots with zero double bookings.' },
  { slug: 'nutritionists', name: 'Nutritionists & Dietitians', category: 'Health & Wellness', baseSlug: 'yoga-instructors', summary: 'Schedule diet assessments, sell meal-plan PDFs, and trigger Day-21 check-ins automatically.' },
  { slug: 'life-coaches', name: 'Life Coaches', category: 'Health & Wellness', baseSlug: 'coaches', summary: 'Offer 1:1 clarity sessions and recurring self-reschedulable coaching slots.' },
  { slug: 'therapists', name: 'Therapists & Psychologists', category: 'Health & Wellness', baseSlug: 'coach', summary: 'Confidential, calm 50-minute therapy booking windows with buffer minutes and reminders.' },
  { slug: 'veterinarians', name: 'Veterinarians', category: 'Medical Specialists', baseSlug: 'doctors', summary: 'Schedule pet wellness visits and video triage without busy clinic phone lines.' },
  { slug: 'astrologers', name: 'Astrologers & Vastu Consultants', category: 'Advisory & Firms', baseSlug: 'business-consultant', summary: 'Collect birth-chart details in booking notes and accept instant UPI fees before consultations.' },
  { slug: 'spa', name: 'Spas & Wellness Retreats', category: 'Health & Wellness', baseSlug: 'salon', summary: 'Self-serve therapy slots with buffer windows and advance payment deposits.' },
  { slug: 'fitness', name: 'Fitness Trainers', category: 'Health & Wellness', baseSlug: 'yoga-instructors', summary: 'Book 1:1 personal training, diet check-ins, and workout templates in one link.' },
  { slug: 'educators', name: 'Educators & Career Mentors', category: 'Creators & Educators', baseSlug: 'tutors', summary: 'Host mentorship calls, mock interviews, and downloadable study kits effortlessly.' },
  { slug: 'content-creators', name: 'Content Creators', category: 'Creators & Educators', baseSlug: 'freelancers', summary: 'Turn Instagram and YouTube traffic into paid 1:1 reviews, brand calls, and digital kits.' },
  { slug: 'musicians', name: 'Musicians & Vocal Coaches', category: 'Creators & Educators', baseSlug: 'tutors', summary: 'Schedule 1:1 music lessons in IST with automated Google Meet links and upfront UPI.' },
  { slug: 'language-teachers', name: 'Language Teachers', category: 'Creators & Educators', baseSlug: 'tutors', summary: 'Run structured 1:1 speaking practice sessions with Day-3 and Day-21 rebook nudges.' },
  { slug: 'events', name: 'Event Organisers', category: 'Creators & Educators', baseSlug: 'coworking-spaces', summary: 'Coordinate client planning calls and venue walkthroughs with zero calendar clash.' },
  { slug: 'agencies', name: 'Agencies & Studios', category: 'Creators & Educators', baseSlug: 'business-consultant', summary: 'Book paid creative audits, sprint workshops, and discovery calls from one clean URL.' },
  { slug: 'driving-schools', name: 'Driving Schools', category: 'Venues & Experiences', baseSlug: 'coworking-spaces', summary: 'Let learners reserve practical driving slots cleanly with instant confirmations.' },
  { slug: 'conference-halls', name: 'Conference Halls', category: 'Venues & Experiences', baseSlug: 'coworking-spaces', summary: 'Publish hourly hall availability and collect advance booking deposits seamlessly.' },
  { slug: 'photo-studios', name: 'Photo Studios', category: 'Venues & Experiences', baseSlug: 'photographers', summary: 'Self-serve cyclorama and studio slot reservations with turnover buffers.' },
  { slug: 'sports-turf', name: 'Sports & Turf Owners', category: 'Venues & Experiences', baseSlug: 'coworking-spaces', summary: 'Eliminate "is turf free at 7 PM?" calls with live hourly slot booking and UPI deposits.' },
]

export function getIndustryBySlug(slug: string): IndustrySpec {
  const direct = INDUSTRIES_DATA.find((item) => item.slug === slug)
  if (direct) return direct

  const extra = EXTRA_PROFESSIONS.find((item) => item.slug === slug)
  if (extra) {
    const fallbackBase =
      INDUSTRIES_DATA.find((item) => item.slug === extra.baseSlug) || INDUSTRIES_DATA[1]
    return {
      ...fallbackBase,
      slug: extra.slug,
      name: extra.name,
      category: extra.category,
      headline: `${extra.name}: calm scheduling & upfront UPI payments.`,
      problem: extra.summary,
      benefit:
        'Publish live availability, collect instant UPI bookings, and automate WhatsApp and email reminders from one Meeticulous page.',
    }
  }

  return INDUSTRIES_DATA[0]
}
