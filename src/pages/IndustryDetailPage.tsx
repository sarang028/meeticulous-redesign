import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Sparkles } from 'lucide-react'
import { getIndustryBySlug } from '../data/industries'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionEyebrow } from '../components/ui/MotionReveal'
import { SchedulingScene } from '../components/product-visuals/SchedulingScene'

export const IndustryDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const industry = getIndustryBySlug(slug || 'dentists')
  const [selectedSlot, setSelectedSlot] = useState(industry.sampleSlots[0])

  return (
    <main id="main-content">
      <PageMeta
        title={`Appointment Booking for ${industry.name}`}
        description={industry.benefit}
      />

      {/* Industry Hero */}
      <section className="border-b border-[#E8DFDB] bg-editorial-grid py-14 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <Link
            to="/solutions"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6F6065] hover:text-[#970D38]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Industries
          </Link>

          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionEyebrow>{industry.category} · {industry.name}</SectionEyebrow>
              <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.035em] text-[#24171C] sm:text-5xl lg:text-6xl">
                {industry.headline}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#6F6065] sm:text-lg">
                {industry.benefit}
              </p>

              {/* Interactive Slot Preview Pill */}
              <div className="mt-6 rounded-2xl border border-[#E8DFDB] bg-white p-4 shadow-xs">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#970D38]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Sample {industry.name} Slots
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {industry.sampleSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                        selectedSlot === slot
                          ? 'border-[#970D38] bg-[#970D38] text-white'
                          : 'border-[#E8DFDB] bg-[#FCF9F5] text-[#24171C]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/booking"
                  className="inline-flex items-center gap-2 rounded-full bg-[#970D38] px-7 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#720B2D]"
                >
                  Try interactive booking demo
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/pricing"
                  className="rounded-full border border-[#D9CBD0] bg-white px-7 py-3.5 text-sm font-bold text-[#24171C] hover:border-[#970D38]"
                >
                  See Starter &amp; Pro pricing
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[30px] border border-[#E8DFDB] bg-white p-3 shadow-[0_24px_56px_rgba(69,9,30,0.14)]">
                <div className="relative h-[320px] overflow-hidden rounded-[22px] sm:h-[400px]">
                  <img
                    src={industry.image}
                    alt={industry.imageAlt}
                    className="h-full w-full object-cover"
                  />
                  {/* Floating Booking Widget Overlay */}
                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/60 bg-white/95 p-4 shadow-lg backdrop-blur-md">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold text-[#24171C]">
                          {industry.sampleService.title}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#6F6065]">
                          <Clock className="h-3 w-3 text-[#970D38]" aria-hidden="true" />
                          {industry.sampleService.duration} · {industry.sampleService.mode} ·{' '}
                          <span className="font-semibold text-[#27845C]">{selectedSlot}</span>
                        </p>
                      </div>
                      <span className="rounded-full bg-[#970D38] px-3.5 py-1 text-xs font-bold text-white tabular-nums">
                        ₹{industry.sampleService.price}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Common Challenges & Tailored Workflow */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1380px] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-extrabold text-[#24171C] sm:text-3xl">
              Common {industry.name.toLowerCase()} scheduling headaches
            </h2>
            <p className="mt-2 text-sm text-[#6F6065]">{industry.problem}</p>
            <div className="mt-6 space-y-3">
              {industry.challenges.map((c) => (
                <div key={c.title} className="rounded-2xl border border-[#E8DFDB] bg-white p-5">
                  <h3 className="text-base font-bold text-[#24171C]">{c.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6F6065]">{c.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="text-2xl font-extrabold text-[#24171C] sm:text-3xl">
              Your calm 3-step booking workflow
            </h2>
            <p className="mt-2 text-sm text-[#6F6065]">
              How Meeticulous handles slots, UPI pre-payment, and reminders automatically.
            </p>
            <div className="mt-6 space-y-3">
              {industry.workflow.map((w, idx) => (
                <div
                  key={w.step}
                  className="flex gap-4 rounded-2xl border border-[#E8DFDB] bg-[#FCF9F5] p-5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#970D38] text-xs font-bold text-white tabular-nums">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#24171C]">{w.step}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#6F6065]">{w.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Live Calendar Demo */}
      <section className="border-y border-[#E8DFDB] bg-[#F6EFE7]/70 py-16">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-extrabold text-[#24171C] sm:text-3xl">
                Preview the live calendar experience
              </h2>
              <p className="mt-1 text-sm text-[#6F6065]">
                Clients pick an open date and IST slot synced directly with your Google Calendar.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#27845C]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              No guest password required
            </span>
          </div>
          <SchedulingScene />
        </div>
      </section>

      {/* Industry FAQs */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="text-2xl font-extrabold text-[#24171C]">
            {industry.name} FAQs
          </h2>
          <div className="mt-6 space-y-3">
            {industry.faqs.map((faq) => (
              <details
                key={faq.q}
                open
                className="rounded-2xl border border-[#E8DFDB] bg-white p-5"
              >
                <summary className="cursor-pointer text-sm font-bold text-[#24171C]">
                  {faq.q}
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-[#6F6065]">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
