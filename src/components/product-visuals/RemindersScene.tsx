import React, { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Check, CheckCheck, Mail, MessageCircle, Smartphone } from 'lucide-react'

const REMINDER_STEPS = [
  {
    id: 'confirm',
    badge: 'T + 0 sec · Instant',
    channel: 'WhatsApp + Email',
    title: 'Booking & UPI Receipt Sent',
    message:
      'Confirmed: Dental Consult with Dr. Kulkarni on Dec 18 at 11:30 AM IST. Receipt ₹500 + Google Meet / Clinic map attached.',
    status: 'Delivered',
  },
  {
    id: '24h',
    badge: 'T - 24 hrs · Auto',
    channel: 'WhatsApp Reminder',
    title: '24-Hour Heads-Up Nudge',
    message:
      'Reminder: Your consultation is tomorrow at 11:30 AM IST. Need to adjust? Self-reschedule in 1 tap via your booking link.',
    status: 'Read ✓✓',
  },
  {
    id: '1h',
    badge: 'T - 1 hr · Auto',
    channel: 'WhatsApp + Email',
    title: '1-Hour Starting Soon Alert',
    message:
      'Starting in 60 minutes (11:30 AM IST). Tap here for your direct joining link or clinic directions.',
    status: 'Delivered',
  },
  {
    id: 'day3',
    badge: 'T + 3 days · Rebook',
    channel: 'Email Follow-Up',
    title: 'Day-3 Rebook & Review Check-In',
    message:
      'Hope your session helped! Share a quick verified review or book your follow-up slot directly from your host link.',
    status: 'Scheduled',
  },
]

export const RemindersScene: React.FC = () => {
  const prefersReduced = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (prefersReduced || paused) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % REMINDER_STEPS.length)
    }, 3400)
    return () => clearInterval(timer)
  }, [prefersReduced, paused])

  const active = REMINDER_STEPS[activeIndex]

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="rounded-[28px] border border-[#E8DFDB] bg-gradient-to-br from-[#FCF9F5] via-[#F4DFE5]/50 to-[#F6EFE7] p-5 shadow-md sm:p-7"
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
        {/* Scheduled Timeline Controls */}
        <div className="space-y-2.5 lg:col-span-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#970D38]">
            Automated Notification Timeline
          </p>
          {REMINDER_STEPS.map((item, idx) => {
            const isSelected = idx === activeIndex
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setPaused(true)
                  setActiveIndex(idx)
                }}
                className={`flex w-full items-start justify-between gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                  isSelected
                    ? 'border-[#970D38] bg-white shadow-sm'
                    : 'border-[#E8DFDB] bg-white/60 hover:bg-white'
                }`}
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#970D38]">
                    {item.badge}
                  </span>
                  <p className="mt-0.5 text-sm font-bold text-[#24171C]">{item.title}</p>
                  <p className="text-xs text-[#6F6065]">{item.channel}</p>
                </div>
                <span
                  className={`mt-1 shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    isSelected ? 'bg-[#27845C]/12 text-[#27845C]' : 'bg-[#F6EFE7] text-[#6F6065]'
                  }`}
                >
                  {item.status}
                </span>
              </button>
            )
          })}
        </div>

        {/* Smartphone Notification Mockup */}
        <div className="flex justify-center lg:col-span-6">
          <div className="w-full max-w-[330px] rounded-[34px] border-[5px] border-[#24171C] bg-[#FAF7F4] p-4 shadow-[0_24px_50px_rgba(36,23,28,0.22)]">
            <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-[#24171C]/20" />
            <div className="flex items-center justify-between text-[11px] font-bold text-[#6F6065]">
              <span className="inline-flex items-center gap-1">
                <Smartphone className="h-3.5 w-3.5 text-[#970D38]" aria-hidden="true" />
                Guest Preview
              </span>
              <span>IST · Live</span>
            </div>

            <motion.div
              key={active.id}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mt-4 space-y-3"
            >
              {/* WhatsApp-style Bubble */}
              <div className="rounded-2xl rounded-tl-sm border border-[#27845C]/25 bg-[#EAF6F0] p-3.5 shadow-xs">
                <div className="flex items-center justify-between text-[11px] font-bold text-[#27845C]">
                  <span className="inline-flex items-center gap-1">
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    WhatsApp Alert
                  </span>
                  <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#24171C]">{active.message}</p>
              </div>

              {/* Email Companion Preview */}
              <div className="rounded-2xl border border-[#E8DFDB] bg-white p-3.5 shadow-xs">
                <div className="flex items-center justify-between text-[11px] font-bold text-[#970D38]">
                  <span className="inline-flex items-center gap-1">
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Email Confirmation
                  </span>
                  <Check className="h-3.5 w-3.5 text-[#27845C]" aria-hidden="true" />
                </div>
                <p className="mt-1 text-xs font-semibold text-[#24171C]">{active.title}</p>
                <p className="mt-0.5 text-[11px] text-[#6F6065]">
                  Calendar invite (.ics) &amp; manage-booking link included.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
