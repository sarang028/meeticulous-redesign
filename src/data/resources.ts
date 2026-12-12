import type { BlogArticle, CareerRole, GlossaryEntry, HelpDoc, MessageTemplate } from '../types'

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    slug: 'booking-page',
    term: 'Booking page',
    category: 'Scheduling',
    shortDef: 'A personal web page where clients see your services and book a time.',
    explanation:
      'Your booking page acts as a focused mini-website containing your bio, services, session durations, prices, verification badges, and real-time open slots.',
    meeticulousContext: 'Every host receives a clean personal URL such as meeticulous.com/your-name on both Starter and Pro.',
    relatedSlugs: ['booking-link', 'availability-24-7', 'direct-booking'],
  },
  {
    slug: 'booking-link',
    term: 'Booking link',
    category: 'Scheduling',
    shortDef: 'The single shareable URL that opens your booking page.',
    explanation:
      'Instead of pasting available dates in WhatsApp or email threads, professionals share one memorable URL in Instagram bios, LinkedIn profiles, and email signatures.',
    meeticulousContext: 'Usernames follow 3–30 lowercase letters, numbers, or hyphens.',
    relatedSlugs: ['booking-page', 'direct-booking', 'time-slot'],
  },
  {
    slug: 'no-show',
    term: 'No-show',
    category: 'Scheduling',
    shortDef: 'A client who books an appointment and never turns up.',
    explanation:
      'No-shows leave unrecoverable gaps in clinic chairs, studios, and consulting calendars. Pre-payment and timed reminders are the two strongest defenses.',
    meeticulousContext: 'Meeticulous sends automatic 24-hour and 1-hour reminders and collects payments upfront.',
    relatedSlugs: ['advance-payment', 'reminder', 'whatsapp-reminder'],
  },
  {
    slug: 'advance-payment',
    term: 'Advance payment',
    category: 'Payments & Tax',
    shortDef: 'Collecting payment at the moment a client books, before the appointment.',
    explanation:
      'Collecting fees before confirming a slot turns tentative interest into committed attendance and eliminates awkward post-call payment chasing.',
    meeticulousContext: 'Runs through Razorpay supporting UPI, cards, and netbanking in INR.',
    relatedSlugs: ['upi', 'no-show', 'cancellation-policy'],
  },
  {
    slug: 'availability',
    term: 'Availability',
    category: 'Scheduling',
    shortDef: 'The hours and days you let clients book, synced to your calendar.',
    explanation:
      'Availability rules determine which weekdays, morning/evening windows, and break gaps appear as selectable time slots to clients.',
    meeticulousContext: 'Calculated automatically from working hours, blocked dates, existing bookings, and Google Calendar events.',
    relatedSlugs: ['google-calendar-sync', 'buffer-time', 'lead-time'],
  },
  {
    slug: 'double-booking',
    term: 'Double booking',
    category: 'Scheduling',
    shortDef: 'Two clients booked into the same slot by mistake.',
    explanation:
      'Manual spreadsheets or unsynced phone bookings often cause overlapping appointments. Real-time slot locking prevents two guests from claiming one slot.',
    meeticulousContext: 'Two-way Google Calendar sync plus checkout slot-locking prevent overlaps.',
    relatedSlugs: ['google-calendar-sync', 'availability', 'time-slot'],
  },
  {
    slug: 'buffer-time',
    term: 'Buffer time',
    category: 'Scheduling',
    shortDef: 'A gap automatically held before or after each appointment.',
    explanation:
      'Buffers protect transition time for writing consultation notes, sanitizing dental operatories, resetting a studio room, or grabbing water between calls.',
    meeticulousContext: 'Configurable grace minutes before and/or after any service.',
    relatedSlugs: ['availability', 'lead-time', 'time-slot'],
  },
  {
    slug: 'lead-time',
    term: 'Lead time',
    category: 'Scheduling',
    shortDef: 'The minimum notice required before a slot can be booked.',
    explanation:
      'Setting a 4-hour or 24-hour lead time ensures nobody books an unexpected consultation 10 minutes before you sit down for dinner.',
    meeticulousContext: 'Supports same-day bookings or configurable minimum advance notice.',
    relatedSlugs: ['availability', 'buffer-time', 'availability-24-7'],
  },
  {
    slug: 'cancellation-policy',
    term: 'Cancellation policy',
    category: 'Payments & Tax',
    shortDef: 'Your rules for refunds and changes when a client cancels.',
    explanation:
      'Clear cancellation windows set expectations fairly before checkout so both host and client know how refunds behave.',
    meeticulousContext: 'Standard policy: 24h+ before = 100% service price refunded; 6–24h = 50%; under 6h = no refund (host cancel = 100% including Platform Fee).',
    relatedSlugs: ['reschedule', 'advance-payment', 'no-show'],
  },
  {
    slug: 'reschedule',
    term: 'Reschedule',
    category: 'Scheduling',
    shortDef: 'Moving an existing booking to a new time without rebooking.',
    explanation:
      'Rescheduling preserves the original payment and updates both calendars automatically instead of cancelling and starting over.',
    meeticulousContext: 'Self-serve guest rescheduling is included on Pro (first reschedule free).',
    relatedSlugs: ['cancellation-policy', 'reminder', 'time-slot'],
  },
  {
    slug: 'reminder',
    term: 'Appointment reminder',
    category: 'Automation',
    shortDef: 'An automatic message that nudges a client before their appointment.',
    explanation:
      'Pre-session nudges remind clients of date, time, and meeting link or clinic address without the host messaging manually.',
    meeticulousContext: 'Sent automatically 24 hours and 1 hour before every confirmed session.',
    relatedSlugs: ['whatsapp-reminder', 'no-show', 'meeting-link'],
  },
  {
    slug: 'whatsapp-reminder',
    term: 'WhatsApp reminder',
    category: 'Automation',
    shortDef: 'An appointment reminder delivered over WhatsApp.',
    explanation:
      'In India, WhatsApp achieves far higher open rates than email alone, making 24h and 1h WhatsApp reminders essential for punctuality.',
    meeticulousContext: 'Included free for 60 days on Starter and always enabled on Pro.',
    relatedSlugs: ['reminder', 'no-show', 'intake-form'],
  },
  {
    slug: 'upi',
    term: 'UPI payment',
    category: 'Payments & Tax',
    shortDef: "India's instant bank-to-bank payment system (PhonePe, Google Pay, Paytm).",
    explanation:
      'Unified Payments Interface lets Indian guests pay in seconds via QR or UPI ID without typing card numbers.',
    meeticulousContext: 'Supported natively inside Razorpay checkout alongside cards and netbanking.',
    relatedSlugs: ['payment-gateway', 'advance-payment', 'payout'],
  },
  {
    slug: 'gst-invoice',
    term: 'GST invoice',
    category: 'Payments & Tax',
    shortDef: 'A tax-compliant invoice that itemises the GST charged on a service.',
    explanation:
      'Proper CGST/SGST or IGST tax invoices keep platform charges, subscriptions, and business deductions clean for accounting.',
    meeticulousContext: 'Issued for Pro subscriptions, platform fees, and commission invoices; optional guest GSTIN supported.',
    relatedSlugs: ['platform-fee', 'commission', 'payment-gateway'],
  },
  {
    slug: 'payment-gateway',
    term: 'Payment gateway',
    category: 'Payments & Tax',
    shortDef: "The service that securely processes a client's online payment.",
    explanation:
      'An RBI-regulated processor handles encryption, UPI handshakes, card authentication, and settlement routing safely.',
    meeticulousContext: 'Meeticulous runs securely on Razorpay (~2.4% gateway fee on appointments, included in product commission).',
    relatedSlugs: ['upi', 'payout', 'advance-payment'],
  },
  {
    slug: 'payout',
    term: 'Payout',
    category: 'Payments & Tax',
    shortDef: 'The transfer of your earned booking money to your bank account.',
    explanation:
      'Once sessions clear and KYC verification is complete, collected booking revenue transfers directly to your linked bank account.',
    meeticulousContext: 'Automatic via Razorpay Route 24 hours after session completion (requires KYC).',
    relatedSlugs: ['payment-gateway', 'commission', 'gst-invoice'],
  },
  {
    slug: 'commission',
    term: 'Commission',
    category: 'Payments & Tax',
    shortDef: 'A percentage of each booking the platform keeps.',
    explanation:
      'Free tiers typically charge a percentage per paid booking, while paid plans reduce or remove commission for higher-volume hosts.',
    meeticulousContext: 'Starter: 9% on appointments (12% products/courses). Pro: 0% on appointments (6% products/courses).',
    relatedSlugs: ['platform-fee', 'payout', 'gst-invoice'],
  },
  {
    slug: 'platform-fee',
    term: 'Platform fee',
    category: 'Payments & Tax',
    shortDef: 'A small fixed charge per booking, instead of a percentage cut.',
    explanation:
      'A flat booking fee keeps software infrastructure sustainable without taking a percentage slice from high-ticket consultations.',
    meeticulousContext: 'Guests pay a flat ₹10 Platform Fee (GST included: ₹8.47 + ₹1.53 GST) on appointments ≥ ₹300.',
    relatedSlugs: ['commission', 'gst-invoice', 'advance-payment'],
  },
  {
    slug: 'google-calendar-sync',
    term: 'Google Calendar sync',
    category: 'Automation',
    shortDef: 'Two-way linking of your bookings with your Google Calendar.',
    explanation:
      'Reads existing calendar events to block busy times and writes newly confirmed sessions directly onto your schedule.',
    meeticulousContext: 'Automatically creates Google Meet links and updates when bookings reschedule or cancel.',
    relatedSlugs: ['double-booking', 'meeting-link', 'availability'],
  },
  {
    slug: 'round-robin',
    term: 'Round-robin booking',
    category: 'Scheduling',
    shortDef: 'Spreading bookings evenly across several team members.',
    explanation:
      'Used by multi-person clinics or sales teams to distribute incoming appointments equitably based on member availability.',
    meeticulousContext: 'Transparently noted on Meeticulous as a future multi-staff roadmap item (single-host today).',
    relatedSlugs: ['availability', 'direct-booking', 'double-booking'],
  },
  {
    slug: 'intake-form',
    term: 'Intake form',
    category: 'Scheduling',
    shortDef: 'Questions a client answers while booking, so you arrive prepared.',
    explanation:
      'Gathering goals, symptoms, URLs, or tax context during checkout avoids spending the first 10 minutes of a call asking basics.',
    meeticulousContext: 'Guests can enter notes and optional billing/GSTIN details during booking.',
    relatedSlugs: ['booking-page', 'meeting-link', 'time-slot'],
  },
  {
    slug: 'digital-product',
    term: 'Digital product',
    category: 'Products & Growth',
    shortDef: 'A downloadable item (guide, template, recording) sold from your page.',
    explanation:
      'Digital products decouple earnings from your calendar hours by letting visitors buy checklists, notes, or kits 24/7.',
    meeticulousContext: 'Unlimited on Starter & Pro with ₹0 guest platform fee and all-in 12% / 6% rate.',
    relatedSlugs: ['booking-page', 'commission', 'upi'],
  },
  {
    slug: 'meeting-link',
    term: 'Meeting link',
    category: 'Automation',
    shortDef: 'The video-call URL auto-created for an online booking.',
    explanation:
      'Generating a unique video room automatically for each booking eliminates frantic "where is the link?" messages 2 minutes before start.',
    meeticulousContext: 'Meeticulous generates Google Meet links automatically for online appointments.',
    relatedSlugs: ['google-calendar-sync', 'reminder', 'time-slot'],
  },
  {
    slug: 'placeholder-meeting',
    term: 'Placeholder meeting',
    category: 'Scheduling',
    shortDef: 'A calendar hold that reserves time before the real meeting is confirmed.',
    explanation:
      'Useful when waiting on a client confirmation or protecting deep-work blocks so public booking pages read that time as busy.',
    meeticulousContext: 'Any busy event on your connected Google Calendar acts as an automatic block.',
    relatedSlugs: ['soft-booking', 'google-calendar-sync', 'double-booking'],
  },
  {
    slug: 'recurring-meeting',
    term: 'Recurring meeting',
    category: 'Scheduling',
    shortDef: 'A meeting that repeats on a fixed pattern, such as every Tuesday at 6 pm.',
    explanation:
      'Common for weekly coaching retainers, physiotherapy plans, or tutoring batches.',
    meeticulousContext: 'Currently each booking is scheduled individually; recurring bookings are openly listed on the roadmap.',
    relatedSlugs: ['time-slot', 'reschedule', 'round-robin'],
  },
  {
    slug: 'soft-booking',
    term: 'Soft booking',
    category: 'Scheduling',
    shortDef: 'A tentative reservation held without payment or full confirmation.',
    explanation:
      'Soft holds often lead to high no-show rates when clients treat tentative dates casually.',
    meeticulousContext: 'Meeticulous prevents unpaid slot squatting by requiring payment confirmation for paid services.',
    relatedSlugs: ['advance-payment', 'placeholder-meeting', 'no-show'],
  },
  {
    slug: 'direct-booking',
    term: 'Direct booking',
    category: 'Products & Growth',
    shortDef: 'A client booking straight with you, not through a marketplace or agent.',
    explanation:
      'Sharing your own booking link keeps the relationship and client history directly under your brand.',
    meeticulousContext: 'Works seamlessly alongside discovery on Meeticulous Explore.',
    relatedSlugs: ['booking-link', 'booking-page', 'commission'],
  },
  {
    slug: 'preferred-time',
    term: 'Preferred time',
    category: 'Scheduling',
    shortDef: 'The time slot a client asks for when requesting an appointment.',
    explanation:
      'In request-based forms, clients submit a preferred time and wait for manual approval—often triggering back-and-forth emails.',
    meeticulousContext: 'Live slot selection replaces guesswork with instant real-time confirmation.',
    relatedSlugs: ['time-slot', 'availability-24-7', 'double-booking'],
  },
  {
    slug: 'availability-24-7',
    term: '24/7 availability',
    category: 'Scheduling',
    shortDef: 'Clients can book any time of day, even when you are offline.',
    explanation:
      'Clients often browse Instagram or LinkedIn late at night; self-serve pages capture bookings while you sleep.',
    meeticulousContext: 'Your public page accepts bookings round-the-clock strictly within your configured working hours.',
    relatedSlugs: ['booking-page', 'lead-time', 'availability'],
  },
  {
    slug: 'time-slot',
    term: 'Time slot',
    category: 'Scheduling',
    shortDef: 'A single bookable block of time on your schedule, like 11:00–11:30.',
    explanation:
      'Time slots break your day into clear durations matching each service (15, 30, 45, 60, or 90 minutes).',
    meeticulousContext: 'Shown in the host’s time zone (typically IST) with real-time conflict checking.',
    relatedSlugs: ['availability', 'buffer-time', 'booking-page'],
  },
]

export const MESSAGE_TEMPLATES: MessageTemplate[] = [
  {
    id: 'confirm-whatsapp',
    title: 'Instant Booking Confirmation + Receipt',
    category: 'Confirmation',
    channel: 'WhatsApp',
    body: 'Hi {{ClientName}}, your {{ServiceName}} on {{Date}} at {{Time}} IST is confirmed! Payment of {{Amount}} received. Join / location details: {{Link}}. Looking forward to speaking with you.',
  },
  {
    id: 'confirm-clinic',
    title: 'Clinic Visit Confirmation',
    category: 'Confirmation',
    channel: 'SMS',
    body: 'Confirmed: {{ServiceName}} for {{ClientName}} on {{Date}} at {{Time}}. Advance fee {{Amount}} received. Please arrive 5 minutes early. Need to adjust? Reply here or use {{Link}}.',
  },
  {
    id: 'reminder-24h',
    title: '24-Hour Friendly Reminder',
    category: 'Reminder',
    channel: 'WhatsApp',
    body: 'Hello {{ClientName}}, quick reminder for your {{ServiceName}} tomorrow ({{Date}}) at {{Time}} IST. Join link: {{Link}}. Please let us know at least 6 hours ahead if anything changes.',
  },
  {
    id: 'reminder-1h',
    title: '1-Hour Session Starting Soon',
    category: 'Reminder',
    channel: 'WhatsApp',
    body: 'Hi {{ClientName}}, we start in 1 hour at {{Time}} IST for {{ServiceName}}. Here is your direct link: {{Link}}. See you shortly!',
  },
  {
    id: 'reminder-hindi',
    title: 'Hinglish 24-Hour Appointment Reminder',
    category: 'Reminder',
    channel: 'Hindi / Hinglish',
    body: 'Namaste {{ClientName}}, kal {{Date}} ko {{Time}} baje aapka {{ServiceName}} scheduled hai. Link/details: {{Link}}. Time par milte hain!',
  },
  {
    id: 'reschedule-host',
    title: 'Polite Host Reschedule Request',
    category: 'Reschedule',
    channel: 'Email',
    body: 'Hi {{ClientName}}, an urgent conflict came up during our {{Date}} {{Time}} slot for {{ServiceName}}. Could we move to another slot that works for you? Pick any open time directly here: {{Link}}.',
  },
  {
    id: 'cancel-policy',
    title: 'Cancellation & Refund Summary',
    category: 'Cancellation',
    channel: 'Email',
    body: 'Hi {{ClientName}}, your {{ServiceName}} scheduled for {{Date}} at {{Time}} has been cancelled. Under our policy (24h+ = 100% refund, 6–24h = 50%), your eligible refund is initiated to your original payment method within 5–7 working days.',
  },
  {
    id: 'followup-day3',
    title: 'Day-3 Post-Session Check-In + Review',
    category: 'Follow-up',
    channel: 'WhatsApp',
    body: 'Hi {{ClientName}}, hope the action steps from our {{ServiceName}} on {{Date}} are already helping! If you have 30 seconds, a quick review on {{Link}} helps others discover my work.',
  },
  {
    id: 'away-afterhours',
    title: 'WhatsApp Business After-Hours Reply',
    category: 'Away Message',
    channel: 'WhatsApp',
    body: 'Thanks for messaging! We are currently offline and reply between 10 AM – 7 PM IST. Want to lock a session right now? Pick an open slot 24/7 at {{Link}}.',
  },
  {
    id: 'payment-gentle',
    title: 'Gentle Pre-Session Payment Nudge',
    category: 'Payment Reminder',
    channel: 'WhatsApp',
    body: 'Hi {{ClientName}}, to lock your {{ServiceName}} slot on {{Date}} at {{Time}}, please complete the {{Amount}} UPI payment via {{Link}}. Once confirmed, your calendar invite sends automatically.',
  },
  {
    id: 'payment-hindi',
    title: 'Payment Reminder in Hinglish',
    category: 'Payment Reminder',
    channel: 'Hindi / Hinglish',
    body: 'Namaste {{ClientName}}, {{Date}} ({{Time}}) ke {{ServiceName}} slot ko confirm karne ke liye kripya {{Amount}} payment {{Link}} par complete karein. Payment ke turant baad confirmation mil jayega.',
  },
]

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'how-to-get-clients-as-a-consultant',
    title: 'How to Get Clients as a Consultant in India: 12 Practical Channels',
    category: 'Consultants & Firms',
    summary:
      'Find B2B leads, structure paid discovery calls instead of endless free coffees, and convert LinkedIn interest into booked UPI sessions.',
    image: '/images/blog/consultant-growth.jpg',
    imageAlt: 'Two Indian professionals reviewing strategy notes and laptop in a sunlit workspace',
    readTimeMinutes: 6,
    isDemoContent: true,
    takeaways: [
      'Replace open-ended "let’s catch up" threads with a structured 15-min intro or paid 45-min audit.',
      'Use teardown posts on LinkedIn showing real before/after workflows.',
      'Pair every referral with one frictionless booking link.',
    ],
    sections: [
      {
        heading: 'Why consulting pipelines stall between DM and calendar',
        paragraphs: [
          'Most independent consultants in India do not struggle with expertise—they lose warm prospects inside slow scheduling loops. When someone replies on LinkedIn asking for advice and receives three back-and-forth date emails, urgency evaporates.',
          'Turning that interest into a single link—where prospects see your scope, pick an IST time slot, and pay upfront via UPI—removes friction on both sides.',
        ],
      },
      {
        heading: 'Paid discovery vs. free intro calls',
        paragraphs: [
          'Short 15-minute fit checks work well when capped to two or three slots per week. For deep architectural, tax, or marketing reviews, charging ₹999–₹2,499 upfront filters out casual shoppers and funds high-signal preparation.',
          'Note: This redesign article summarizes the verified topic from Meeticulous’s blog index as illustrative demonstration editorial.',
        ],
      },
    ],
  },
  {
    slug: 'best-platform-to-sell-digital-products-india',
    title: 'Selling Digital Products in India: UPI, GST & Payout Economics',
    category: 'Digital Products',
    summary:
      'Compare how Indian solo pros price guides, checklists, and video lessons cleanly with built-in UPI and transparent commission rates.',
    image: '/images/blog/digital-products.jpg',
    imageAlt: 'Minimalist editorial desk with laptop, cream notebook, and stoneware mug',
    readTimeMinutes: 5,
    isDemoContent: true,
    takeaways: [
      'Package recurring client questions into ₹199–₹799 downloadable playbooks.',
      'On Meeticulous Pro, digital products carry an all-in 6% rate with ₹0 guest platform fee.',
      'Attach checklists right beside 1:1 booking slots for natural cross-sell.',
    ],
    sections: [
      {
        heading: 'Start with the questions clients already ask you',
        paragraphs: [
          'If you explain the same audit checklist, tax prep sheet, or workout plan three times a week on calls, you already have your first digital product.',
          'Hosting guides directly on your booking page means visitors who are not ready for a ₹1,999 session can still buy a ₹499 template immediately.',
        ],
      },
      {
        heading: 'Transparent rupee math matters',
        paragraphs: [
          'International platforms often charge USD card fees and currency conversion spreads. Built-for-India UPI checkout and clear GST invoices keep payouts predictable.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-start-online-yoga-classes',
    title: 'How to Run 1:1 Yoga & Wellness Sessions in IST with Zero Admin',
    category: 'Wellness & Creators',
    summary:
      'Fix calm morning and evening IST blocks, automate Google Meet links, and stop chasing WhatsApp fee screenshots.',
    image: '/images/industries/yoga-fitness.jpg',
    imageAlt: 'Indian yoga instructor seated calmly in a sunlit studio',
    readTimeMinutes: 4,
    isDemoContent: true,
    takeaways: [
      'Split availability into clean morning (6–9 AM) and evening (5–8 PM) IST blocks.',
      'Automate 24h and 1h WhatsApp reminders for punctual attendance.',
      'Pair 1:1 sessions with downloadable posture and breathwork PDFs.',
    ],
    sections: [
      {
        heading: 'Protect your quiet morning routine',
        paragraphs: [
          'Teachers often wake up to ten unread messages asking if 7 AM is free. Publishing real-time availability lets students claim open windows the night before while you rest.',
        ],
      },
      {
        heading: 'Consistent attendance with automated nudges',
        paragraphs: [
          'Timed 24-hour and 1-hour reminders bring clients onto the mat on time with their Google Meet link already in hand.',
        ],
      },
    ],
  },
  {
    slug: 'get-started-with-meeticulous',
    title: "Get Started with Meeticulous: A Beginner's 3-Screen Setup Guide",
    category: 'Product Guides',
    summary:
      'Claim your link, publish your first paid or free service, connect Google Calendar, and accept your first UPI booking in minutes.',
    image: '/images/industries/freelancer-creator.jpg',
    imageAlt: 'Young Indian independent creator working at a warm sunlit desk',
    readTimeMinutes: 4,
    isDemoContent: true,
    takeaways: [
      'Sign in with Google—no separate password required.',
      'Three onboarding screens: claim username, add first service, go live.',
      'Start free forever on Starter; upgrade to Pro when bookings cross ~₹1,110/month.',
    ],
    sections: [
      {
        heading: 'Three calm steps to go live',
        paragraphs: [
          'Sign in with Google, confirm your `meeticulous.com/your-name` URL, and create your first 15, 30, 45, or 60-minute service. Connect Google Calendar whenever you are ready so personal events block conflicts automatically.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-ask-customers-for-reviews',
    title: 'How to Ask Clients for Reviews (Without Sounding Pushy)',
    category: 'Client Growth',
    summary:
      'Timing windows, WhatsApp scripts, and how completion-gated reviews build lasting trust on your booking page.',
    image: '/images/industries/consultant.jpg',
    imageAlt: 'Indian consultant conversing warmly with a client in a bright office',
    readTimeMinutes: 5,
    isDemoContent: true,
    takeaways: [
      'Ask within 24–72 hours of a completed session while results feel fresh.',
      'Name the specific problem you solved together in your follow-up note.',
      'Keep review links one tap away in Day-3 follow-ups.',
    ],
    sections: [
      {
        heading: 'Ask right when the clarity lands',
        paragraphs: [
          'Waiting three weeks to ask for feedback forces clients to reconstruct what happened. A brief Day-3 check-in feels helpful rather than transactional.',
        ],
      },
    ],
  },
  {
    slug: 'digital-marketing-for-architects',
    title: 'Digital Marketing for Architects: Turning Portfolio Views into Paid Site Visits',
    category: 'Consultants & Firms',
    summary:
      'Pair architectural case studies with paid initial feasibility visits so studio hours stay focused on serious projects.',
    image: '/images/industries/architect.jpg',
    imageAlt: 'Indian architect inspecting floor plans and material swatches on oak desk',
    readTimeMinutes: 5,
    isDemoContent: true,
    takeaways: [
      'Showcase completed spaces with clear budget ranges before prospects book.',
      'Charge an upfront fee for initial site visits to filter serious homeowners.',
      'Add 45-minute travel buffers around in-person visits.',
    ],
    sections: [
      {
        heading: 'Qualify projects before crossing city traffic',
        paragraphs: [
          'Attaching a modest upfront consultation fee to site visits immediately separates curious window-shoppers from homeowners ready to build.',
        ],
      },
    ],
  },
]

export const CAREERS_DATA: CareerRole[] = [
  {
    slug: 'digital-marketeer',
    title: 'Digital Marketeer',
    department: 'Marketing',
    location: 'Remote / India',
    type: 'Full-time (Reference listing)',
    summary:
      'Own paid + organic growth for Meeticulous — from ad campaigns to content that turns creators into customers.',
    responsibilities: [
      'Plan and run paid campaigns across Meta, Google, and emerging channels.',
      'Own the content calendar: landing pages, email, and social.',
      'Track funnels end-to-end and report on CAC, conversion, and retention.',
      'Partner with product on launches and lifecycle messaging.',
    ],
    requirements: [
      '2+ years in performance or growth marketing for a consumer/SaaS product.',
      'Hands-on with Meta Ads Manager, Google Ads, and analytics tools.',
      'Strong writing — you can turn a feature into a story.',
      'Comfortable owning numbers and reporting on them.',
    ],
    niceToHave: [
      'Experience marketing to creators or SMBs in India.',
      'Basic design skills (Canva/Figma) for quick assets.',
      'SEO/content-led growth experience.',
    ],
    statusNote:
      'Preserved from the Meeticulous reference listing. Current active vacancy status is not independently verified in this redesign showcase—check meeticulous.com/careers for live openings.',
  },
  {
    slug: 'mern-stack-developer',
    title: 'MERN Stack Developer',
    department: 'Engineering',
    location: 'Remote / India',
    type: 'Full-time (Reference listing)',
    summary:
      'Build calm, reliable booking, Razorpay payout, and calendar-sync infrastructure for Indian independent professionals.',
    responsibilities: [
      'Ship responsive React interfaces and resilient Node/Express APIs.',
      'Maintain high-reliability webhook flows for payments, OTP, and calendar sync.',
      'Improve performance, accessibility, and core scheduling edge cases.',
    ],
    requirements: [
      'Strong proficiency in React, TypeScript/JavaScript, Node.js, and MongoDB/SQL.',
      'Experience debugging payment gateways, timezones, and API integrations.',
      'Care for clean architecture, testing, and user experience.',
    ],
    niceToHave: [
      'Experience with Razorpay, Google Calendar APIs, or WhatsApp Cloud API.',
      'Passion for developer tools and Indian creator SaaS.',
    ],
    statusNote:
      'Listed on the Meeticulous careers sitemap. Verify live hiring status directly on meeticulous.com/careers.',
  },
  {
    slug: 'sales-associate',
    title: 'Sales Associate',
    department: 'Growth & Partnerships',
    location: 'Remote / India',
    type: 'Full-time (Reference listing)',
    summary:
      'Help clinics, coaching practices, and studios transition from WhatsApp scheduling chaos to calm booking pages.',
    responsibilities: [
      'Run consultative demos showing scheduling, UPI checkout, and reminders.',
      'Onboard new hosts across healthcare, advisory, and creator categories.',
      'Gather structured product feedback directly from Indian SMBs.',
    ],
    requirements: [
      'Clear, empathetic spoken and written communication in English and Hindi.',
      'Comfort running live product walkthroughs over Google Meet.',
      'Organized follow-through and CRM hygiene.',
    ],
    niceToHave: [
      'Prior SaaS onboarding or B2B SMB sales experience in India.',
    ],
    statusNote:
      'Listed on the Meeticulous careers sitemap. Verify live hiring status directly on meeticulous.com/careers.',
  },
]

export const HELP_DOCS: HelpDoc[] = [
  {
    slug: 'what-is-meeticulous',
    title: 'What is Meeticulous?',
    category: 'Platform & Safety',
    summary:
      'An India-first booking-and-payments platform for people who sell their time — coaches, tutors, consultants, clinics, and creators.',
    sections: [
      {
        heading: 'What it does',
        body: [
          'You set up your services once, share one link (meeticulous.com/your-name), and clients pick a time and pay in a single flow.',
          'Your Google Calendar syncs two-way, your client list builds itself, and confirmations + reminders go out automatically via email and WhatsApp.',
        ],
      },
      {
        heading: 'Who it is for',
        body: [
          'Hosts (creators): independent professionals who take bookings and get paid directly—solo coaches, tutors, consultants, clinics, and studios.',
          'Guests (clients): anyone booking those services. Guests only need a phone number and email—no separate account setup required.',
        ],
      },
    ],
  },
  {
    slug: 'booking-a-service',
    title: 'How booking a service works',
    category: 'For Guests',
    summary: 'Open a host link, pick an open slot in IST, verify with OTP, and pay securely via Razorpay.',
    sections: [
      {
        heading: 'Four steps to confirm',
        body: [
          '1. Open the host’s page and choose the service you want.',
          '2. Pick an open date and time slot (calculated live from working hours, buffers, and Google Calendar).',
          '3. Enter your name, email, phone number, and optional notes or GSTIN—verify with a 6-digit OTP.',
          '4. Complete UPI/card payment via Razorpay (or confirm instantly for free services).',
        ],
      },
      {
        heading: 'Rescheduling & refunds',
        body: [
          'Self-serve rescheduling is available when your host is on Pro (first reschedule free). For cancellations: 24+ hours ahead refunds 100% of the service price; 6–24 hours ahead refunds 50%; under 6 hours carries no refund.',
        ],
      },
    ],
  },
  {
    slug: 'becoming-a-host',
    title: 'Becoming a host in three screens',
    category: 'For Hosts',
    summary: 'Sign in with Google, claim your custom link, add your first service, and start accepting bookings free.',
    sections: [
      {
        heading: 'Three-screen onboarding',
        body: [
          '1. Your page: confirm your link (3–30 lowercase characters, numbers, or hyphens) and select your profession.',
          '2. First service: set name, duration (15, 30, 45, or 60 min), ₹ price (min ₹100 for paid, or free), and online/in-person mode.',
          '3. You are live: optionally turn on WhatsApp booking alerts and upload a cover photo.',
        ],
      },
      {
        heading: 'KYC and payouts',
        body: [
          'You can publish services and accept bookings immediately without KYC. Complete KYC when ready to receive automatic Razorpay Route payouts to your bank account 24 hours after each completed session.',
        ],
      },
    ],
  },
  {
    slug: 'pricing-and-commission',
    title: 'Plans, commission & Platform Fee',
    category: 'Payments & Plans',
    summary: 'Starter (₹0 forever) vs Pro (₹199/month or ₹1,199/year, GST included) with 0% appointment commission.',
    sections: [
      {
        heading: 'Plan breakdown',
        body: [
          'Starter is free forever with 9% commission on paid appointments and 12% all-in on digital products, courses, and memberships.',
          'Pro is ₹199/month or ₹1,199/year (GST included; founding annual offer ₹899/year) with 0% Meeticulous platform commission on appointments and 6% all-in on digital products.',
        ],
      },
      {
        heading: 'Fees on a paid appointment',
        body: [
          'Guests pay a flat ₹10 Platform Fee (₹8.47 + ₹1.53 GST) on appointments of ₹300 or more. Razorpay gateway fees (~2.4%) and statutory TDS/TCS apply separately on appointments.',
        ],
      },
    ],
  },
  {
    slug: 'is-my-payment-and-data-safe',
    title: 'Payments, refunds & data safety',
    category: 'Platform & Safety',
    summary: 'RBI-regulated Razorpay processing, server-side payment verification, and strict data privacy.',
    sections: [
      {
        heading: 'Security architecture',
        body: [
          'Payments run through Razorpay (UPI, cards, netbanking) and card details are never stored on Meeticulous servers. Every booking confirms only after server-side payment verification.',
          'For payment tracing, account requests, or missed host sessions (report within 7 days), contact team@meeticulous.com.',
        ],
      },
    ],
  },
]
