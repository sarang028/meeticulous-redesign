import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BarChart3,
  BellRing,
  Calculator,
  CalendarCheck,
  CheckCircle2,
  Heart,
  IndianRupee,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { PageMeta } from '../components/ui/PageMeta'
import { MotionReveal, SectionEyebrow } from '../components/ui/MotionReveal'
import { Hero3DEcosystem } from '../components/product-visuals/Hero3DEcosystem'
import { SchedulingScene } from '../components/product-visuals/SchedulingScene'
import { Payments3DScene } from '../components/product-visuals/Payments3DScene'
import { AnalyticsScene } from '../components/product-visuals/AnalyticsScene'
import { RemindersScene } from '../components/product-visuals/RemindersScene'
import { HowItWorksShowcase } from '../components/product-visuals/HowItWorksShowcase'
import { HostBadgeArtwork } from '../components/badges/HostBadgeArtwork'
import { INDUSTRIES_DATA } from '../data/industries'
import { HOST_BADGES } from '../data/experts'
import { TESTIMONIALS } from '../data/testimonials'

type FeatureTab = 'scheduling' | 'payments' | 'analytics' | 'reminders'

export const HomePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FeatureTab>('scheduling')
  const featuredIndustries = INDUSTRIES_DATA.slice(0, 6)
  const featuredStories = TESTIMONIALS.slice(0, 3)

  return (
    <main id="main-content">
      <PageMeta
        title="Appointment Booking Software with UPI Payments"
        description="One calm booking link for Indian professionals: 24/7 scheduling, upfront Razorpay UPI payments, Google Calendar sync, and automated WhatsApp & email reminders."
      />

      {/* 1. SPLIT HERO WITH 3D APPOINTMENT ECOSYSTEM */}
      <section className="relative overflow-hidden border-b border-[#E8DFDB] bg-editorial-grid pb-16 pt-10 sm:pb-24 sm:pt-16">
        <div className="mx-auto grid max-w-[1380px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          {/* Left Narrative */}
          <div className="lg:col-span-6">
            <SectionEyebrow>Booking · UPI Payments · Reminders</SectionEyebrow>
            <h1 className="mt-5 text-[42px] font-extrabold leading-[1.05] tracking-[-0.035em] text-[#24171C] sm:text-[60px] lg:text-[74px]">
              Make time for{' '}
              <span className="font-editorial italic font-normal text-[#970D38]">
                your best work.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#6F6065] sm:text-lg">
              Appointment scheduling software built for Indian professionals. Share one link (<span className="font-semibold text-[#24171C]">meeticulous.com/you</span>) that handles live calendar slots, upfront UPI payments via Razorpay, and automatic WhatsApp &amp; email reminders.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/booking"
                className="inline-flex items-center gap-2 rounded-full bg-[#970D38] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(151,13,56,0.28)] transition hover:bg-[#720B2D] active:scale-[0.98]"
              >
                Try Interactive Booking
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 rounded-full border border-[#D9CBD0] bg-white px-7 py-3.5 text-sm font-bold text-[#24171C] transition hover:border-[#970D38]/40 hover:bg-[#F4DFE5]/40"
              >
                See Starter &amp; Pro Plans
              </Link>
            </div>

            {/* Verified Trust Indicators */}
            <div className="mt-9 grid grid-cols-2 gap-3 border-t border-[#E8DFDB] pt-6 sm:grid-cols-3">
              <div>
                <p className="text-lg font-extrabold text-[#970D38] tabular-nums">0% cut</p>
                <p className="text-xs text-[#6F6065]">Appointment commission on Pro</p>
              </div>
              <div>
                <p className="text-lg font-extrabold text-[#24171C] tabular-nums">UPI &amp; Cards</p>
                <p className="text-xs text-[#6F6065]">Razorpay instant checkout</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-lg font-extrabold text-[#27845C] tabular-nums">₹0 Starter</p>
                <p className="text-xs text-[#6F6065]">Free forever · No card needed</p>
              </div>
            </div>
          </div>

          {/* Right 3D Product Ecosystem */}
          <div className="lg:col-span-6">
            <Hero3DEcosystem />
          </div>
        </div>
      </section>

      {/* 2. VERIFIED PLATFORM CAPABILITIES BAR */}
      <section className="border-b border-[#E8DFDB] bg-white py-6">
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-4 px-4 text-xs font-semibold text-[#6F6065] sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 text-[#24171C]">
            <CheckCircle2 className="h-4 w-4 text-[#27845C]" aria-hidden="true" />
            Two-way Google Calendar + Auto Google Meet
          </span>
          <span className="inline-flex items-center gap-2 text-[#24171C]">
            <IndianRupee className="h-4 w-4 text-[#970D38]" aria-hidden="true" />
            Razorpay UPI, Cards &amp; GST Invoices
          </span>
          <span className="inline-flex items-center gap-2 text-[#24171C]">
            <BellRing className="h-4 w-4 text-[#970D38]" aria-hidden="true" />
            24h &amp; 1h WhatsApp + Email Reminders
          </span>
          <span className="inline-flex items-center gap-2 text-[#24171C]">
            <ShieldCheck className="h-4 w-4 text-[#C6A46C]" aria-hidden="true" />
            OTP Guest Booking · Made in India
          </span>
        </div>
      </section>

      {/* 3. INTERACTIVE PRODUCT SHOWCASE (TABS + BESPOKE SCENES) */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <SectionEyebrow>Product Suite</SectionEyebrow>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#24171C] sm:text-5xl">
                  Your entire booking business, in one calm place.
                </h2>
                <p className="mt-3 text-base text-[#6F6065] sm:text-lg">
                  Explore live interactive product scenes for scheduling, UPI payments, analytics, and automated reminders—or inspect all 10 features on the Features page.
                </p>
              </div>
              <Link
                to="/features"
                className="inline-flex items-center gap-2 self-start rounded-full border border-[#E8DFDB] bg-white px-5 py-2.5 text-sm font-bold text-[#970D38] shadow-xs transition hover:border-[#970D38]"
              >
                Explore all 10 features
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </MotionReveal>

          {/* Interactive Tab Bar */}
          <div
            role="tablist"
            aria-label="Core product scenes"
            className="mt-9 flex flex-wrap gap-2"
          >
            {[
              { id: 'scheduling', label: 'Online Scheduling', icon: CalendarCheck },
              { id: 'payments', label: '3D UPI Checkout', icon: IndianRupee },
              { id: 'analytics', label: 'Revenue Analytics', icon: BarChart3 },
              { id: 'reminders', label: 'Automated Reminders', icon: BellRing },
            ].map((tab) => {
              const Icon = tab.icon
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveTab(tab.id as FeatureTab)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-all ${
                    active
                      ? 'bg-[#970D38] text-white shadow-sm'
                      : 'border border-[#E8DFDB] bg-white text-[#24171C] hover:border-[#970D38]/40'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {tab.label}
                </button>
              )
            })}
          </div>

          <div className="mt-6">
            {activeTab === 'scheduling' && <SchedulingScene />}
            {activeTab === 'payments' && <Payments3DScene />}
            {activeTab === 'analytics' && <AnalyticsScene />}
            {activeTab === 'reminders' && <RemindersScene />}
          </div>
        </div>
      </section>

      {/* 4. INDUSTRIES PHOTOGRAPHY SHOWCASE */}
      <section className="border-y border-[#E8DFDB] bg-[#F6EFE7]/75 py-16 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <SectionEyebrow>35+ Professions</SectionEyebrow>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#24171C] sm:text-5xl">
                  Built around how real practices work.
                </h2>
                <p className="mt-3 text-base text-[#6F6065] sm:text-lg">
                  From dental chairs and CA tax desks to architectural site visits and coaching sessions, every industry gets tailored booking buffers and UPI workflows.
                </p>
              </div>
              <Link
                to="/solutions"
                className="inline-flex items-center gap-2 self-start rounded-full bg-[#24171C] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#45091E]"
              >
                Browse all industries
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </MotionReveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredIndustries.map((ind) => (
              <Link
                key={ind.slug}
                to={`/for/${ind.slug}`}
                className="group overflow-hidden rounded-[24px] border border-[#E8DFDB] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(114,11,45,0.10)]"
              >
                <div className="relative h-56 overflow-hidden bg-[#F4DFE5]">
                  <img
                    src={ind.image}
                    alt={ind.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Floating Micro-Slot Overlay */}
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-white/60 bg-white/92 px-3 py-2 text-xs shadow-sm backdrop-blur-md">
                    <span className="font-bold text-[#24171C] truncate">{ind.sampleService.title}</span>
                    <span className="ml-2 shrink-0 rounded-full bg-[#970D38] px-2.5 py-0.5 text-[11px] font-bold text-white tabular-nums">
                      ₹{ind.sampleService.price}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#970D38]">
                    {ind.category}
                  </span>
                  <h3 className="mt-1.5 text-xl font-bold text-[#24171C] group-hover:text-[#970D38]">
                    {ind.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#6F6065]">
                    {ind.benefit}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#970D38]">
                    Explore workflow
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SIX-STEP SCROLL-DRIVEN HOW IT WORKS */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="max-w-2xl">
              <SectionEyebrow>How It Works</SectionEyebrow>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#24171C] sm:text-5xl">
                One link. Six calm steps.
              </h2>
              <p className="mt-3 text-base text-[#6F6065] sm:text-lg">
                Scroll or select any step to see how Meeticulous moves a client from link click to confirmed UPI payout.
              </p>
            </div>
          </MotionReveal>

          <div className="mt-10">
            <HowItWorksShowcase />
          </div>
        </div>
      </section>

      {/* 6. HOST BADGES & TOOLS SPLIT BENTO */}
      <section className="border-y border-[#E8DFDB] bg-[#FCF9F5] py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1380px] gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Host Badges Showcase Card */}
          <div className="rounded-[28px] border border-[#E8DFDB] bg-white p-7 shadow-xs lg:col-span-6 sm:p-9">
            <SectionEyebrow>Host Credentials</SectionEyebrow>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-[#24171C] sm:text-3xl">
              Trust signals built into every verified host page.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#6F6065]">
              Hosts verify Google and LinkedIn identity ownership and earn the Reliable Host shield after 25+ completed bookings with zero host cancellations in 90 days.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-3">
              {HOST_BADGES.map((badge) => (
                <div
                  key={badge.slug}
                  className="flex flex-col items-center rounded-2xl border border-[#E8DFDB] bg-[#FCF9F5] p-4 text-center"
                >
                  <HostBadgeArtwork slug={badge.slug} size="md" />
                  <p className="mt-3 text-xs font-bold text-[#24171C]">{badge.name}</p>
                </div>
              ))}
            </div>
            <Link
              to="/badges"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#970D38] hover:text-[#720B2D]"
            >
              Inspect Host Badges &amp; verification criteria
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Free Calculators & Resources Card */}
          <div className="flex flex-col justify-between rounded-[28px] border border-[#E8DFDB] bg-gradient-to-br from-[#45091E] to-[#720B2D] p-7 text-white shadow-md lg:col-span-6 sm:p-9">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#C6A46C]">
                <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                Free Business Calculators &amp; Resources
              </span>
              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Calculate no-show losses, GST &amp; Pro break-even before switching.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F4DFE5]/85">
                Explore live rupee calculators, all 30 plain-English scheduling glossary terms, and copy-paste WhatsApp &amp; Hinglish message templates.
              </p>
            </div>
            <div className="mt-7 grid gap-2.5 sm:grid-cols-3">
              <Link
                to="/tools/no-show-cost-calculator"
                className="rounded-2xl border border-white/15 bg-white/10 p-3.5 text-xs font-bold text-white transition hover:bg-white/18"
              >
                No-Show Loss Calculator →
              </Link>
              <Link
                to="/tools/gst-calculator"
                className="rounded-2xl border border-white/15 bg-white/10 p-3.5 text-xs font-bold text-white transition hover:bg-white/18"
              >
                GST Tax Calculator →
              </Link>
              <Link
                to="/earnings-calculator"
                className="rounded-2xl border border-white/15 bg-white/10 p-3.5 text-xs font-bold text-white transition hover:bg-white/18"
              >
                Earnings &amp; Plan Calc →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. VERIFIED WALL OF LOVE PREVIEW */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <SectionEyebrow>Wall of Love</SectionEyebrow>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#24171C] sm:text-5xl">
                Real hosts. Real stories.
              </h2>
              <p className="mt-2 text-sm text-[#6F6065]">
                Verbatim testimonials preserved from Meeticulous’s public Wall of Love—zero fabricated quotes or star ratings.
              </p>
            </div>
            <Link
              to="/wall-of-love"
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#E8DFDB] bg-white px-5 py-2.5 text-sm font-bold text-[#970D38] hover:border-[#970D38]"
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              Read all 16 host stories
            </Link>
          </div>

          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {featuredStories.map((story) => (
              <article
                key={story.id}
                className="flex flex-col justify-between rounded-[24px] border border-[#E8DFDB] bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex flex-wrap gap-1.5">
                    {story.benefitTags.map((t) => (
                      <span
                        key={t.label}
                        className="rounded-full bg-[#F4DFE5]/65 px-2.5 py-0.5 text-[11px] font-bold text-[#970D38]"
                      >
                        {t.label}
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-[#24171C]">“{story.quote}”</p>
                </div>
                <div className="mt-6 flex items-center gap-3 border-t border-[#E8DFDB] pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#970D38] text-xs font-bold text-white">
                    {story.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#24171C]">{story.name}</p>
                    <p className="text-xs text-[#6F6065]">{story.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. EDITORIAL FINAL CTA */}
      <section className="pb-20 pt-4">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-[32px] border border-[#E8DFDB] bg-gradient-to-br from-[#F4DFE5] via-[#FCF9F5] to-[#F6EFE7] p-8 text-center shadow-sm sm:p-14">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1 text-xs font-bold text-[#970D38] shadow-xs">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Interactive Redesign Showcase
            </span>
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold tracking-tight text-[#24171C] sm:text-5xl">
              See the entire booking &amp; expert experience in action.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-[#6F6065]">
              Browse real Meeticulous hosts on Explore or test the 8-step interactive appointment &amp; UPI checkout demonstration.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <Link
                to="/booking"
                className="rounded-full bg-[#970D38] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#720B2D]"
              >
                Launch Booking Demo
              </Link>
              <Link
                to="/explore"
                className="rounded-full border border-[#D9CBD0] bg-white px-7 py-3.5 text-sm font-bold text-[#24171C] transition hover:border-[#970D38]"
              >
                Explore Verified Experts
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
