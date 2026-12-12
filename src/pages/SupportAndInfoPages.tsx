import React, { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  LifeBuoy,
  Mail,
  MessageCircle,
  Search,
  ShieldCheck,
} from 'lucide-react'
import { HELP_DOCS } from '../data/resources'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionEyebrow } from '../components/ui/MotionReveal'

const HELP_FAQS = [
  {
    q: 'How do I book an appointment on Meeticulous?',
    cat: 'Booking',
    a: 'Open the host’s link, pick a service, choose an open IST date and time slot, confirm your phone/email via 6-digit OTP, and pay securely via Razorpay (UPI, cards, or netbanking).',
  },
  {
    q: 'Do guests need to create a password or account?',
    cat: 'Booking',
    a: 'No. Guests book directly using their phone number and email—an automatic guest profile is created on your first booking.',
  },
  {
    q: 'What is the ₹10 Platform Fee?',
    cat: 'Payments',
    a: 'Guests pay a flat ₹10 Platform Fee (₹8.47 + ₹1.53 GST) on appointments priced at ₹300 or above. Free services, appointments under ₹300, digital products, courses, and memberships carry ₹0 Platform Fee.',
  },
  {
    q: 'How do refunds and cancellations work?',
    cat: 'Payments',
    a: 'Cancel 24+ hours before a session for a 100% service-price refund; 6–24 hours ahead for 50%; under 6 hours carries no refund. If a host cancels or misses a slot (report within 7 days to team@meeticulous.com), you receive a full refund including Platform Fee.',
  },
  {
    q: 'When do hosts receive payouts?',
    cat: 'Host Setup',
    a: 'Payouts run automatically through Razorpay Route 24 hours after a session ends (once your host KYC verification is active).',
  },
  {
    q: 'Can hosts reschedule or let guests reschedule themselves?',
    cat: 'Host Setup',
    a: 'Hosts can reschedule on any plan. Self-serve guest rescheduling (first reschedule free) is included on the Pro plan.',
  },
]

export const HelpPage: React.FC = () => {
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('All')

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase()
    return HELP_FAQS.filter((f) => {
      const catOk = cat === 'All' || f.cat === cat
      const qOk = !q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)
      return catOk && qOk
    })
  }, [query, cat])

  return (
    <main id="main-content">
      <PageMeta
        title="Help & Support Center"
        description="Search Meeticulous FAQs and documentation for booking, Razorpay UPI payments, refunds, KYC payouts, and Google Calendar sync."
      />

      <section className="border-b border-[#E8DFDB] bg-editorial-grid py-14 sm:py-18">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <SectionEyebrow>Help Center &amp; Documentation</SectionEyebrow>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#24171C] sm:text-5xl">
            How can we help?
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#6F6065]">
            Clear answers on OTP booking, Razorpay UPI checkout, automatic refunds, and setting up your host booking link.
          </p>

          <div className="mt-7 flex flex-col gap-3 rounded-3xl border border-[#E8DFDB] bg-white p-4 shadow-xs sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F6065]"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search help articles and FAQs"
                placeholder="Search refunds, OTP, UPI, payouts, reschedule..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-full border border-[#E8DFDB] bg-[#FCF9F5] py-2.5 pl-10 pr-4 text-sm"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Booking', 'Payments', 'Host Setup'].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  className={`rounded-full px-3.5 py-2 text-xs font-bold ${
                    cat === c ? 'bg-[#970D38] text-white' : 'bg-[#FCF9F5] text-[#6F6065]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#24171C]">Documentation guides</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {HELP_DOCS.map((doc) => (
              <Link
                key={doc.slug}
                to={`/help/docs/${doc.slug}`}
                className="group rounded-[24px] border border-[#E8DFDB] bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-[#970D38]"
              >
                <span className="rounded-full bg-[#F4DFE5] px-2.5 py-0.5 text-[10px] font-bold text-[#970D38]">
                  {doc.category}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#24171C] group-hover:text-[#970D38]">
                  {doc.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#6F6065]">{doc.summary}</p>
              </Link>
            ))}
          </div>

          <h2 className="mt-14 text-2xl font-extrabold text-[#24171C]">
            Frequently asked questions
          </h2>
          <div className="mt-5 space-y-3">
            {filteredFaqs.map((faq) => (
              <details
                key={faq.q}
                className="rounded-2xl border border-[#E8DFDB] bg-white p-5"
              >
                <summary className="cursor-pointer text-sm font-bold text-[#24171C]">
                  {faq.q}
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-[#6F6065]">{faq.a}</p>
              </details>
            ))}
          </div>

          {/* Verified Contact Strip */}
          <div className="mt-12 grid gap-4 rounded-[28px] border border-[#E8DFDB] bg-[#45091E] p-7 text-white sm:grid-cols-2 sm:items-center">
            <div>
              <h3 className="flex items-center gap-2 text-xl font-bold">
                <LifeBuoy className="h-5 w-5 text-[#C6A46C]" aria-hidden="true" />
                Need direct payment or booking help?
              </h3>
              <p className="mt-1.5 text-sm text-[#F4DFE5]/85">
                Include your Booking ID or payment reference when reaching out to Meeticulous Support.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 sm:justify-end">
              <a
                href="mailto:team@meeticulous.com"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#970D38]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                team@meeticulous.com
              </a>
              <a
                href="https://wa.me/15559708785?text=Namaste%2C%20I%20want%20to%20talk%20about%20Meeticulous"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-xs font-bold text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp Support
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export const HelpDocDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const doc = HELP_DOCS.find((d) => d.slug === slug) || HELP_DOCS[0]

  return (
    <main id="main-content" className="py-12 sm:py-16">
      <PageMeta title={`${doc.title} — Help Docs`} description={doc.summary} />
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Link
          to="/help"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6F6065] hover:text-[#970D38]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Help Center
        </Link>

        <article className="mt-6 rounded-[28px] border border-[#E8DFDB] bg-white p-7 shadow-xs sm:p-10">
          <span className="rounded-full bg-[#F4DFE5] px-3 py-1 text-xs font-bold text-[#970D38]">
            {doc.category}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-[#24171C] sm:text-4xl">{doc.title}</h1>
          <p className="mt-3 text-base text-[#6F6065]">{doc.summary}</p>

          <div className="mt-8 space-y-6">
            {doc.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="text-xl font-bold text-[#24171C]">{sec.heading}</h2>
                <div className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-[#6F6065]">
                  {sec.body.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      </div>
    </main>
  )
}

export const ContactPage: React.FC = () => (
  <main id="main-content" className="py-14 sm:py-18">
    <PageMeta
      title="Contact Support"
      description="Reach Meeticulous support at team@meeticulous.com or via WhatsApp."
    />
    <div className="mx-auto max-w-4xl px-4 sm:px-6">
      <SectionEyebrow>Contact</SectionEyebrow>
      <h1 className="mt-4 text-4xl font-extrabold text-[#24171C]">Reach Meeticulous</h1>
      <p className="mt-3 text-base text-[#6F6065]">
        For real booking support, refund tracing, or account questions, contact the official Meeticulous support channels below.
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <a
          href="mailto:team@meeticulous.com"
          className="rounded-[24px] border border-[#E8DFDB] bg-white p-7 shadow-xs hover:border-[#970D38]"
        >
          <Mail className="h-6 w-6 text-[#970D38]" aria-hidden="true" />
          <h2 className="mt-3 text-xl font-bold text-[#24171C]">Email Support</h2>
          <p className="mt-1 text-sm text-[#6F6065]">team@meeticulous.com</p>
        </a>
        <a
          href="https://wa.me/15559708785?text=Namaste%2C%20I%20want%20to%20talk%20about%20Meeticulous"
          target="_blank"
          rel="noreferrer noopener"
          className="rounded-[24px] border border-[#E8DFDB] bg-white p-7 shadow-xs hover:border-[#27845C]"
        >
          <MessageCircle className="h-6 w-6 text-[#27845C]" aria-hidden="true" />
          <h2 className="mt-3 text-xl font-bold text-[#24171C]">WhatsApp</h2>
          <p className="mt-1 text-sm text-[#6F6065]">Chat with the Meeticulous team ↗</p>
        </a>
      </div>
    </div>
  </main>
)

export const AboutPage: React.FC = () => (
  <main id="main-content" className="py-14 sm:py-18">
    <PageMeta
      title="About Meeticulous — The Calm Way to Sell Your Time"
      description="Built in Odisha by Rajmudra Media LLP, Meeticulous gives Indian professionals one calm link for booking, UPI payments, and reminders."
    />
    <div className="mx-auto max-w-4xl px-4 sm:px-6">
      <SectionEyebrow>Made in India · Rajmudra Media LLP</SectionEyebrow>
      <h1 className="mt-4 text-4xl font-extrabold text-[#24171C] sm:text-5xl">
        The calm way to sell your time.
      </h1>
      <p className="mt-4 text-base leading-relaxed text-[#6F6065] sm:text-lg">
        Meeticulous was created in Odisha for India’s independent coaches, tutors, clinicians, architects, consultants, and creators who want scheduling, upfront UPI checkout, and WhatsApp reminders in one quiet page—without bloated international USD pricing.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          { k: 'Built for India', v: 'INR pricing, UPI via Razorpay & GST tax invoices built in.' },
          { k: '0% Pro Cut', v: 'Flat ₹1,199/year keeps appointment commissions at zero.' },
          { k: 'Human Support', v: 'Direct email & WhatsApp support at team@meeticulous.com.' },
        ].map((c) => (
          <div key={c.k} className="rounded-2xl border border-[#E8DFDB] bg-white p-5">
            <h2 className="text-base font-bold text-[#970D38]">{c.k}</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#6F6065]">{c.v}</p>
          </div>
        ))}
      </div>
    </div>
  </main>
)

export const BecomeHostPage: React.FC = () => (
  <main id="main-content" className="py-14 sm:py-18">
    <PageMeta
      title="Become a Host — Launch Your Booking Page Free"
      description="Create your meeticulous.com/your-name booking page in three screens using Google Sign-In."
    />
    <div className="mx-auto max-w-4xl px-4 sm:px-6">
      <SectionEyebrow>3-Screen Host Onboarding</SectionEyebrow>
      <h1 className="mt-4 text-4xl font-extrabold text-[#24171C] sm:text-5xl">
        Go live on Starter free forever.
      </h1>
      <p className="mt-3 text-base text-[#6F6065]">
        No credit card and no separate password—sign in with Google on meeticulous.com or preview the booking workflow here first.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          { step: '1. Your page', desc: 'Pick your unique link (3–30 chars) and profession.' },
          { step: '2. First service', desc: 'Set duration (15–60 min), ₹ price, and Meet/in-person mode.' },
          { step: '3. You are live', desc: 'Turn on WhatsApp alerts and share your link everywhere.' },
        ].map((s) => (
          <div key={s.step} className="rounded-2xl border border-[#E8DFDB] bg-white p-5">
            <CheckCircle2 className="h-5 w-5 text-[#27845C]" aria-hidden="true" />
            <h2 className="mt-3 text-base font-bold text-[#24171C]">{s.step}</h2>
            <p className="mt-1 text-xs text-[#6F6065]">{s.desc}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href="https://meeticulous.com/become-a-host"
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-2 rounded-full bg-[#970D38] px-6 py-3 text-sm font-bold text-white"
        >
          Open official host signup ↗
        </a>
        <Link
          to="/booking"
          className="inline-flex items-center gap-2 rounded-full border border-[#E8DFDB] bg-white px-6 py-3 text-sm font-bold text-[#24171C]"
        >
          Test booking flow in this demo
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  </main>
)

export const ComparePage: React.FC = () => (
  <main id="main-content" className="py-14 sm:py-18">
    <PageMeta
      title="Compare Meeticulous vs Calendly & Topmate"
      description="Honest comparison of Meeticulous against Calendly, Topmate, Setmore, Acuity, and Zoho Bookings for Indian solo professionals."
    />
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <SectionEyebrow>Honest Positioning</SectionEyebrow>
      <h1 className="mt-4 text-4xl font-extrabold text-[#24171C] sm:text-5xl">
        Built for Indian UPI &amp; WhatsApp workflows.
      </h1>
      <p className="mt-3 text-base text-[#6F6065]">
        Meeticulous combines one booking link, two-way Google Calendar sync, Razorpay UPI checkout, WhatsApp reminders, and 0% appointment commission on Pro (₹1,199/yr). Where international tools differ today—like multi-staff teams, Outlook sync, or custom domains—Meeticulous states those roadmap boundaries openly.
      </p>
      <div className="mt-8 overflow-hidden rounded-3xl border border-[#E8DFDB] bg-white">
        <div className="grid grid-cols-3 border-b border-[#E8DFDB] bg-[#FCF9F5] px-5 py-3 text-xs font-bold uppercase text-[#970D38]">
          <span>Capability</span>
          <span>Meeticulous Pro</span>
          <span>Typical Global Schedulers</span>
        </div>
        {[
          ['Annual Price', '₹1,199/yr (GST incl.)', 'USD monthly/annual subscriptions'],
          ['Appointment Commission', '0% on Pro (9% Starter)', 'Varies by creator platform'],
          ['UPI + Razorpay Checkout', 'Native built-in', 'Often requires external setup'],
          ['WhatsApp + Email Reminders', 'Built-in 24h & 1h', 'Often paid add-on'],
        ].map(([cap, m, g]) => (
          <div key={cap} className="grid grid-cols-3 border-t border-[#E8DFDB] px-5 py-4 text-xs sm:text-sm">
            <span className="font-bold text-[#24171C]">{cap}</span>
            <span className="font-semibold text-[#27845C]">{m}</span>
            <span className="text-[#6F6065]">{g}</span>
          </div>
        ))}
      </div>
    </div>
  </main>
)

export const LegalPage: React.FC<{ docType: 'terms' | 'privacy' | 'refund' }> = ({ docType }) => {
  const map = {
    terms: {
      title: 'Terms of Service (Summary)',
      body: 'Meeticulous is operated by Rajmudra Media LLP. This independent redesign showcase demonstrates interface and workflow concepts; live terms govern accounts at meeticulous.com/terms.',
    },
    privacy: {
      title: 'Privacy Policy (Summary)',
      body: 'Guest booking details (name, email, phone, optional notes/GSTIN) are used solely to deliver bookings and reminders and are never sold. View the official policy at meeticulous.com/privacy.',
    },
    refund: {
      title: 'Refund & Cancellation Policy (Summary)',
      body: 'Standard policy: 24+ hours ahead = 100% service-price refund; 6–24 hours = 50%; under 6 hours = no refund. Host cancellations or verified host no-shows (reported within 7 days to team@meeticulous.com) receive a 100% refund including Platform Fee within 5–10 working days.',
    },
  }[docType]

  return (
    <main id="main-content" className="py-14 sm:py-18">
      <PageMeta title={map.title} description={map.body} />
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="rounded-[28px] border border-[#E8DFDB] bg-white p-8 shadow-xs">
          <ShieldCheck className="h-7 w-7 text-[#970D38]" aria-hidden="true" />
          <h1 className="mt-4 text-3xl font-extrabold text-[#24171C]">{map.title}</h1>
          <p className="mt-4 text-base leading-relaxed text-[#6F6065]">{map.body}</p>
          <a
            href={`https://meeticulous.com/${docType}`}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#970D38] hover:underline"
          >
            Read official policy on meeticulous.com ↗
          </a>
        </div>
      </div>
    </main>
  )
}
