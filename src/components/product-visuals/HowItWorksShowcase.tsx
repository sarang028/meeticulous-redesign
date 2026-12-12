import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BarChart3,
  CalendarCheck,
  CheckCircle2,
  IndianRupee,
  Link2,
  ListPlus,
  Share2,
} from 'lucide-react'

const STEPS = [
  {
    num: '01',
    title: 'Create your professional booking page',
    desc: 'Sign in with Google—no separate password—claim your meeticulous.com/your-name URL, and pick your brand accent colour.',
    icon: Link2,
    previewTitle: 'meeticulous.com/aarav-desai',
    previewSub: 'Google OAuth verified · Live in under 3 minutes',
    metric: 'Page Live',
  },
  {
    num: '02',
    title: 'Add services and availability',
    desc: 'Set 15, 30, 45, or 60-minute consultations, digital guides, working hours, buffer gaps, and two-way Google Calendar sync.',
    icon: ListPlus,
    previewTitle: 'Strategy Audit · 45 min · ₹1,499',
    previewSub: '15m buffer added · Google Calendar busy blocks hidden',
    metric: 'Slots Synced',
  },
  {
    num: '03',
    title: 'Share your booking link',
    desc: 'Drop one calm URL in your Instagram bio, LinkedIn featured section, WhatsApp Business away reply, or clinic reception desk.',
    icon: Share2,
    previewTitle: 'Instagram Bio & WhatsApp Reply',
    previewSub: '1-tap link opens live IST calendar 24/7',
    metric: 'Link Shared',
  },
  {
    num: '04',
    title: 'Receive appointments',
    desc: 'Clients choose an open slot, verify via quick 6-digit OTP—no account friction—and attach optional session notes or GSTIN.',
    icon: CalendarCheck,
    previewTitle: 'Dec 18 · 11:30 AM IST Reserved',
    previewSub: 'OTP verified · Auto Google Meet link generated',
    metric: 'Confirmed',
  },
  {
    num: '05',
    title: 'Collect payments upfront',
    desc: 'Guests pay seamlessly via UPI (PhonePe, GPay, Paytm), card, or netbanking through Razorpay. Pro keeps 0% platform commission.',
    icon: IndianRupee,
    previewTitle: '₹1,499 Paid via Razorpay UPI',
    previewSub: 'Automatic payout 24h after session completion',
    metric: '0% Pro Cut',
  },
  {
    num: '06',
    title: 'Manage and grow your business',
    desc: '24h & 1h WhatsApp/email reminders curb no-shows while your Client CRM, Day-21 rebooks, and Creator Intelligence insights compound.',
    icon: BarChart3,
    previewTitle: 'Client CRM + Automated Reminders',
    previewSub: '24h & 1h nudges · GST invoices & TDS logs ready',
    metric: 'Growing',
  },
]

export const HowItWorksShowcase: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0)
  const stepRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    stepRefs.current.forEach((el, idx) => {
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveStep(idx)
          }
        },
        { rootMargin: '-35% 0px -45% 0px', threshold: 0.1 },
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const current = STEPS[activeStep]
  const ActiveIcon = current.icon

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
      {/* Left Interactive Timeline Steps */}
      <div className="space-y-4 lg:col-span-6">
        {STEPS.map((s, idx) => {
          const active = idx === activeStep
          const Icon = s.icon
          return (
            <div
              key={s.num}
              ref={(el) => {
                stepRefs.current[idx] = el
              }}
              onClick={() => setActiveStep(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setActiveStep(idx)
                }
              }}
              className={`cursor-pointer rounded-2xl border p-5 transition-all duration-300 ${
                active
                  ? 'border-[#970D38] bg-white shadow-[0_14px_34px_rgba(151,13,56,0.09)]'
                  : 'border-[#E8DFDB] bg-white/60 hover:bg-white'
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold tabular-nums transition-colors ${
                    active ? 'bg-[#970D38] text-white' : 'bg-[#F4DFE5] text-[#970D38]'
                  }`}
                >
                  {s.num}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-[#24171C] sm:text-lg">{s.title}</h3>
                    <Icon
                      className={`h-4 w-4 shrink-0 ${active ? 'text-[#970D38]' : 'text-[#6F6065]'}`}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6F6065]">{s.desc}</p>

                  {/* Compact Mobile Inline Preview */}
                  <div className="mt-3 flex items-center justify-between rounded-xl border border-[#E8DFDB] bg-[#FCF9F5] px-3.5 py-2.5 lg:hidden">
                    <span className="text-xs font-bold text-[#24171C]">{s.previewTitle}</span>
                    <span className="rounded-full bg-[#27845C]/12 px-2.5 py-0.5 text-[10px] font-bold text-[#27845C]">
                      {s.metric}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Right Sticky Desktop Showcase */}
      <div className="hidden lg:sticky lg:top-24 lg:col-span-6 lg:block">
        <div className="overflow-hidden rounded-[32px] border border-[#E8DFDB] bg-gradient-to-br from-[#FCF9F5] via-[#F4DFE5]/55 to-[#F6EFE7] p-8 shadow-[0_28px_56px_rgba(69,9,30,0.12)]">
          {/* Progress Bar */}
          <div className="mb-6 flex items-center justify-between gap-4">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#970D38] tabular-nums">
              Step {current.num} of 06
            </span>
            <div className="flex flex-1 gap-1.5">
              {STEPS.map((step, i) => (
                <button
                  key={step.num}
                  type="button"
                  aria-label={`Jump to step ${step.num}`}
                  onClick={() => setActiveStep(i)}
                  className={`h-1.5 flex-1 rounded-full transition-all ${
                    i <= activeStep ? 'bg-[#970D38]' : 'bg-[#E8DFDB]'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Animated Product Stage */}
          <div className="rounded-2xl border border-[#E8DFDB] bg-white p-6 shadow-md">
            <div className="flex items-center justify-between border-b border-[#E8DFDB] pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#970D38] text-white shadow-xs">
                  <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#6F6065]">
                    Workflow State
                  </p>
                  <h4 className="text-lg font-bold text-[#24171C]">{current.previewTitle}</h4>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#27845C]/12 px-3 py-1 text-xs font-bold text-[#27845C]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                {current.metric}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#6F6065]">{current.previewSub}</p>

            {/* Step-Specific Visual Mock */}
            <div className="mt-5 grid grid-cols-3 gap-2.5 text-center text-xs">
              <div className="rounded-xl border border-[#E8DFDB] bg-[#FCF9F5] p-3">
                <p className="font-bold text-[#24171C]">Channel</p>
                <p className="mt-0.5 text-[#6F6065]">Web + Mobile</p>
              </div>
              <div className="rounded-xl border border-[#E8DFDB] bg-[#FCF9F5] p-3">
                <p className="font-bold text-[#24171C]">Checkout</p>
                <p className="mt-0.5 text-[#27845C] font-semibold">Razorpay UPI</p>
              </div>
              <div className="rounded-xl border border-[#E8DFDB] bg-[#FCF9F5] p-3">
                <p className="font-bold text-[#24171C]">Sync</p>
                <p className="mt-0.5 text-[#6F6065]">Google + Meet</p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#E8DFDB] pt-4">
              <Link
                to="/booking"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#970D38] hover:text-[#720B2D]"
              >
                Try interactive booking flow
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/how-it-works"
                className="text-xs font-semibold text-[#6F6065] hover:text-[#24171C]"
              >
                Full walkthrough →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
