import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { FEATURES_DATA } from '../data/features'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionEyebrow } from '../components/ui/MotionReveal'
import { SchedulingScene } from '../components/product-visuals/SchedulingScene'
import { Payments3DScene } from '../components/product-visuals/Payments3DScene'
import { AnalyticsScene } from '../components/product-visuals/AnalyticsScene'
import { RemindersScene } from '../components/product-visuals/RemindersScene'
import { FeatureVisualRouter } from '../components/product-visuals/FeatureVisualRouter'

export const FeaturesPage: React.FC = () => {
  const secondaryFeatures = FEATURES_DATA.slice(4)

  return (
    <main id="main-content">
      <PageMeta
        title="Features — Scheduling, UPI Payments, Analytics & Reminders"
        description="Explore all 10 Meeticulous platform capabilities with interactive SaaS demonstrations for scheduling, Razorpay UPI payments, analytics, and automated reminders."
      />

      {/* Editorial Hero */}
      <section className="border-b border-[#E8DFDB] bg-editorial-grid py-16 sm:py-22">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <SectionEyebrow>The Complete Toolkit · 10 Core Features</SectionEyebrow>
            <h1 className="mt-5 text-4xl font-extrabold tracking-[-0.035em] text-[#24171C] sm:text-6xl">
              Less admin.{' '}
              <span className="font-editorial italic font-normal text-[#970D38]">
                More meaningful work.
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#6F6065] sm:text-xl">
              Every feature works as one connected system: live IST availability, two-way Google Calendar sync, upfront Razorpay UPI checkout, automated reminders, and self-building client records.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/booking"
                className="inline-flex items-center gap-2 rounded-full bg-[#970D38] px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#720B2D]"
              >
                Try interactive booking
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 rounded-full border border-[#D9CBD0] bg-white px-6 py-3 text-sm font-bold text-[#24171C] hover:border-[#970D38]"
              >
                Compare Starter &amp; Pro
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Feature Showcases (4 Interactive Full-Width Product Experiences) */}
      <section className="py-16 sm:py-22">
        <div className="mx-auto max-w-[1380px] space-y-20 px-4 sm:px-6 lg:px-8">
          {/* 1. Online Scheduling */}
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#970D38]">
                01 · Online Scheduling
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#24171C] sm:text-4xl">
                {FEATURES_DATA[0].name}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#6F6065]">
                {FEATURES_DATA[0].summary}
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#24171C]">
                {FEATURES_DATA[0].highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#27845C]" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/features/online-scheduling"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#970D38] hover:text-[#720B2D]"
              >
                Explore scheduling workflow
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="lg:col-span-7">
              <SchedulingScene />
            </div>
          </div>

          {/* 2. Upfront 3D UPI Payments */}
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <Payments3DScene />
            </div>
            <div className="order-1 lg:order-2 lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#970D38]">
                02 · Upfront Payments
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#24171C] sm:text-4xl">
                {FEATURES_DATA[1].name}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#6F6065]">
                {FEATURES_DATA[1].summary}
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#24171C]">
                {FEATURES_DATA[1].highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#27845C]" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/features/payments"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#970D38] hover:text-[#720B2D]"
              >
                Explore payment architecture
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* 3. Analytics & Creator Intelligence */}
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#970D38]">
                03 · Analytics &amp; Intelligence
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#24171C] sm:text-4xl">
                {FEATURES_DATA[2].name}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#6F6065]">
                {FEATURES_DATA[2].summary}
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#24171C]">
                {FEATURES_DATA[2].highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#27845C]" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/features/analytics"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#970D38] hover:text-[#720B2D]"
              >
                Inspect analytics dashboard
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="lg:col-span-7">
              <AnalyticsScene />
            </div>
          </div>

          {/* 4. Automated Reminders */}
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <RemindersScene />
            </div>
            <div className="order-1 lg:order-2 lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#970D38]">
                04 · Automated Reminders
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#24171C] sm:text-4xl">
                {FEATURES_DATA[3].name}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#6F6065]">
                {FEATURES_DATA[3].summary}
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#24171C]">
                {FEATURES_DATA[3].highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#27845C]" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/features/notifications"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#970D38] hover:text-[#720B2D]"
              >
                Explore reminder workflows
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Remaining 6 Core Platform Features (Each With Unique Visual Scene) */}
      <section className="border-t border-[#E8DFDB] bg-[#F6EFE7]/70 py-16 sm:py-22">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <SectionEyebrow>More Core Capabilities</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#24171C] sm:text-4xl">
              Six more tools built into every booking link.
            </h2>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {secondaryFeatures.map((feat) => (
              <article
                key={feat.slug}
                className="flex flex-col justify-between rounded-[28px] border border-[#E8DFDB] bg-white p-6 shadow-xs sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#F4DFE5] px-3 py-1 text-[11px] font-bold text-[#970D38]">
                      {feat.planAvailability}
                    </span>
                    <Link
                      to={`/features/${feat.slug}`}
                      className="text-xs font-bold text-[#970D38] hover:underline"
                    >
                      Deep dive →
                    </Link>
                  </div>
                  <h3 className="mt-3 text-2xl font-bold text-[#24171C]">{feat.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6F6065]">{feat.tagline}</p>
                </div>

                <div className="mt-5">
                  <FeatureVisualRouter slug={feat.slug} />
                </div>
              </article>
            ))}
          </div>

          {/* Transparent Scope Disclosure */}
          <div className="mt-12 rounded-[24px] border border-[#E8DFDB] bg-white p-6 sm:p-8">
            <h3 className="text-lg font-bold text-[#24171C]">
              What Meeticulous deliberately keeps simple today
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6F6065]">
              True to Meeticulous’s public documentation: the platform is built for single hosts in India with two-way Google Calendar sync and Razorpay checkout. Multi-staff round-robin teams, Outlook/iCloud sync, recurring auto-repeat bookings, group classes, custom domains, and Zapier/public webhooks are transparently listed on the roadmap rather than claimed as active today.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
