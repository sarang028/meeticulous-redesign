import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Briefcase, CheckCircle2, Info, MapPin } from 'lucide-react'
import { CAREERS_DATA } from '../data/resources'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionEyebrow } from '../components/ui/MotionReveal'
import { HowItWorksShowcase } from '../components/product-visuals/HowItWorksShowcase'
import { AnalyticsScene } from '../components/product-visuals/AnalyticsScene'

export const HowItWorksPage: React.FC = () => (
  <main id="main-content">
    <PageMeta
      title="How Meeticulous Works — Six Simple Steps"
      description="From claiming your booking link to receiving automated payouts via Razorpay—walk through the six-step Meeticulous workflow."
    />

    <section className="border-b border-[#E8DFDB] bg-editorial-grid py-14 sm:py-18">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <SectionEyebrow>Six-Step Workflow</SectionEyebrow>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-[#24171C] sm:text-5xl">
          One link. Six calm steps.
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[#6F6065] sm:text-lg">
          Set up your booking page in three short screens, share one URL everywhere, and let payments, calendar sync, and reminders run automatically.
        </p>
      </div>
    </section>

    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <HowItWorksShowcase />
      </div>
    </section>
  </main>
)

export const StatsPage: React.FC = () => {
  const verifiedFacts = [
    {
      value: '0%',
      label: 'Appointment commission on Pro',
      detail: 'No monthly earning cap—payment gateway fee (~2.4%) and statutory TDS/TCS apply separately.',
    },
    {
      value: 'UPI',
      label: 'India-native Razorpay checkout',
      detail: 'PhonePe, Google Pay, Paytm, cards, and netbanking with automatic payouts 24h after sessions.',
    },
    {
      value: '₹10',
      label: 'Flat guest Platform Fee (≥₹300)',
      detail: 'GST included (₹8.47 + ₹1.53 GST) on appointments ₹300+; ₹0 on products, courses & memberships.',
    },
    {
      value: '10',
      label: 'Core platform features',
      detail: 'Online scheduling, UPI payments, Google Calendar, WhatsApp/email reminders, CRM, analytics & more.',
    },
    {
      value: '30',
      label: 'Plain-English glossary terms',
      detail: 'Covers buffer time, advance payment, no-show, GST invoice, payout, and lead time.',
    },
    {
      value: 'Odisha',
      label: 'Made in India',
      detail: 'Operated and handcrafted by Rajmudra Media LLP for Indian professionals.',
    },
  ]

  return (
    <main id="main-content">
      <PageMeta
        title="Meeticulous by the Numbers — Verified Fast Facts"
        description="Verified platform numbers and honest transparency from Meeticulous: 0% Pro commission, 10 core features, 30 glossary terms, and sample dashboard preview."
      />

      <section className="border-b border-[#E8DFDB] bg-editorial-grid py-14 sm:py-18">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <SectionEyebrow>Verified Platform Facts · Zero Invented Metrics</SectionEyebrow>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-[#24171C] sm:text-5xl">
            Meeticulous by the numbers.
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#6F6065] sm:text-lg">
            Every figure below comes directly from Meeticulous’s published documentation. Following Meeticulous’s own honesty, total GMV or private booking volumes are not fabricated here.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {verifiedFacts.map((fact) => (
              <article
                key={fact.label}
                className="rounded-[24px] border border-[#E8DFDB] bg-white p-7 shadow-xs"
              >
                <p className="text-4xl font-extrabold text-[#970D38] tabular-nums">{fact.value}</p>
                <h2 className="mt-2 text-lg font-bold text-[#24171C]">{fact.label}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#6F6065]">{fact.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <h2 className="text-2xl font-extrabold text-[#24171C] sm:text-3xl">
              Illustrative Host Analytics Preview (Sample Data)
            </h2>
            <p className="mt-1 text-sm text-[#6F6065]">
              Preview of how an individual host tracks sample monthly revenue and booking completion trends.
            </p>
          </div>
          <AnalyticsScene />
        </div>
      </section>
    </main>
  )
}

export const CareersPage: React.FC = () => (
  <main id="main-content">
    <PageMeta
      title="Careers — Build Calm Tools for Indian Professionals"
      description="Explore Meeticulous reference roles including Digital Marketeer, MERN Stack Developer, and Sales Associate."
    />

    <section className="border-b border-[#E8DFDB] bg-editorial-grid py-14 sm:py-18">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <SectionEyebrow>Careers · Remote-First India</SectionEyebrow>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-[#24171C] sm:text-5xl">
          Build calm booking &amp; payment infrastructure for India.
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[#6F6065] sm:text-lg">
          Meeticulous is built by a small, remote-first team in India that cares deeply about craft, honest pricing, and keeping software calm.
        </p>

        <div className="mt-10 space-y-5">
          {CAREERS_DATA.map((role) => (
            <article
              key={role.slug}
              className="flex flex-col justify-between gap-4 rounded-[24px] border border-[#E8DFDB] bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span className="rounded-full bg-[#F4DFE5] px-3 py-0.5 text-[#970D38]">
                    {role.department}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#6F6065]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {role.location}
                  </span>
                  <span className="text-[#6F6065]">· {role.type}</span>
                </div>
                <h2 className="mt-2.5 text-2xl font-bold text-[#24171C]">{role.title}</h2>
                <p className="mt-1.5 max-w-2xl text-sm text-[#6F6065]">{role.summary}</p>
              </div>
              <Link
                to={`/careers/${role.slug}`}
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#970D38] px-5 py-3 text-xs font-bold text-white hover:bg-[#720B2D] sm:self-auto"
              >
                View Role Details
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        <p className="mt-6 flex items-start gap-2 rounded-2xl border border-[#E8DFDB] bg-white p-4 text-xs text-[#6F6065]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#970D38]" aria-hidden="true" />
          <span>
            Role listings mirror Meeticulous’s public sitemap &amp; reference career pages. Confirm live open status directly on meeticulous.com/careers or write to team@meeticulous.com.
          </span>
        </p>
      </div>
    </section>
  </main>
)

export const CareerDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const role = CAREERS_DATA.find((r) => r.slug === slug) || CAREERS_DATA[0]
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [portfolio, setPortfolio] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    setSubmitted(true)
  }

  return (
    <main id="main-content" className="py-12 sm:py-16">
      <PageMeta title={`${role.title} — Careers`} description={role.summary} />
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Link
          to="/careers"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6F6065] hover:text-[#970D38]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All reference roles
        </Link>

        <div className="mt-6 rounded-[28px] border border-[#E8DFDB] bg-white p-7 shadow-xs sm:p-10">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F4DFE5] px-3 py-1 text-[#970D38]">
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              {role.department}
            </span>
            <span className="text-[#6F6065]">{role.location} · {role.type}</span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold text-[#24171C] sm:text-4xl">{role.title}</h1>
          <p className="mt-3 text-base text-[#6F6065]">{role.summary}</p>

          <p className="mt-4 rounded-xl bg-[#FCF9F5] p-3.5 text-xs text-[#6F6065]">
            <Info className="mr-1 inline h-3.5 w-3.5 text-[#970D38]" aria-hidden="true" />
            {role.statusNote}
          </p>

          <div className="mt-8 space-y-6">
            <div>
              <h2 className="text-lg font-bold text-[#24171C]">Responsibilities</h2>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-[#6F6065]">
                {role.responsibilities.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#24171C]">What we are looking for</h2>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-[#6F6065]">
                {role.requirements.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#24171C]">Nice to have</h2>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-[#6F6065]">
                {role.niceToHave.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Demo Application Preview */}
          <div className="mt-10 border-t border-[#E8DFDB] pt-8">
            <h2 className="text-xl font-bold text-[#24171C]">
              Application Preview (Demo Form)
            </h2>
            {submitted ? (
              <div className="mt-4 rounded-2xl bg-[#EAF6F0] p-5 text-sm text-[#27845C]">
                <CheckCircle2 className="mr-2 inline h-4 w-4" aria-hidden="true" />
                Demo application drafted for <strong>{name}</strong>. For real submissions, email{' '}
                <a href="mailto:team@meeticulous.com" className="font-bold underline">
                  team@meeticulous.com
                </a>{' '}
                or visit meeticulous.com/careers.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="text-xs font-bold text-[#24171C]">
                  Full name *
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-[#D9CBD0] bg-[#FCF9F5] px-3.5 py-2.5 text-sm"
                  />
                </label>
                <label className="text-xs font-bold text-[#24171C]">
                  Email *
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[#D9CBD0] bg-[#FCF9F5] px-3.5 py-2.5 text-sm"
                  />
                </label>
                <label className="text-xs font-bold text-[#24171C] sm:col-span-2">
                  LinkedIn / Portfolio URL
                  <input
                    value={portfolio}
                    onChange={(e) => setPortfolio(e.target.value)}
                    placeholder="https://linkedin.com/in/..."
                    className="mt-1.5 w-full rounded-xl border border-[#D9CBD0] bg-[#FCF9F5] px-3.5 py-2.5 text-sm"
                  />
                </label>
                <div className="sm:col-span-2 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="rounded-full bg-[#970D38] px-6 py-3 text-xs font-bold text-white hover:bg-[#720B2D]"
                  >
                    Preview Application Submission
                  </button>
                  <a
                    href="mailto:team@meeticulous.com?subject=Application%20for%20Meeticulous"
                    className="text-xs font-bold text-[#970D38] hover:underline"
                  >
                    Or email team@meeticulous.com directly →
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
