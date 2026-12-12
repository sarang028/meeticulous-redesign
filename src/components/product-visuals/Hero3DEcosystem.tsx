import React, { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  BellRing,
  CalendarCheck,
  CheckCircle2,
  Clock,
  IndianRupee,
  RotateCcw,
  Sparkles,
  TrendingUp,
} from 'lucide-react'

const HeroWebGLBackdrop = lazy(() =>
  import('./HeroWebGLBackdrop').then((m) => ({ default: m.HeroWebGLBackdrop })),
)

const DAYS = [
  { d: 12, status: 'past' },
  { d: 13, status: 'open' },
  { d: 14, status: 'open' },
  { d: 15, status: 'booked' },
  { d: 16, status: 'target' },
  { d: 17, status: 'open' },
  { d: 18, status: 'open' },
  { d: 19, status: 'open' },
  { d: 20, status: 'booked' },
  { d: 21, status: 'open' },
  { d: 22, status: 'open' },
  { d: 23, status: 'open' },
  { d: 24, status: 'off' },
  { d: 25, status: 'open' },
]

const SLOTS = ['10:00 AM', '11:30 AM', '02:30 PM', '04:30 PM']

export const Hero3DEcosystem: React.FC = () => {
  const prefersReduced = useReducedMotion()
  const stageRef = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState<number>(prefersReduced ? 7 : 1)
  const [selectedDay, setSelectedDay] = useState<number>(16)
  const [selectedSlot, setSelectedSlot] = useState<string>('11:30 AM')
  const [tilt, setTilt] = useState({ rx: 4, ry: -6 })

  // Choreographed 10-step hero narrative sequence with gentle looping idle reset
  useEffect(() => {
    if (prefersReduced) {
      setStep(7)
      return
    }

    const timers: number[] = []
    const runSequence = () => {
      setStep(1)
      setSelectedDay(16)
      setSelectedSlot('11:30 AM')
      timers.push(window.setTimeout(() => setStep(2), 450))
      timers.push(window.setTimeout(() => setStep(3), 1000))
      timers.push(window.setTimeout(() => setStep(4), 1600))
      timers.push(window.setTimeout(() => setStep(5), 2300))
      timers.push(window.setTimeout(() => setStep(6), 3050))
      timers.push(window.setTimeout(() => setStep(7), 3800))
    }

    runSequence()
    const loop = window.setInterval(runSequence, 13000)

    return () => {
      timers.forEach((id) => clearTimeout(id))
      clearInterval(loop)
    }
  }, [prefersReduced])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !stageRef.current) return
    const rect = stageRef.current.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({
      rx: Math.max(-7, Math.min(7, -ny * 11 + 3)),
      ry: Math.max(-9, Math.min(9, nx * 13 - 4)),
    })
  }

  const handleMouseLeave = () => {
    setTilt({ rx: 4, ry: -6 })
  }

  const sampleRevenue = step >= 6 ? '₹24,499' : '₹23,000'
  const chartHeights = step >= 6 ? [36, 48, 42, 62, 74, 92] : [36, 48, 42, 62, 74, 79]

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto w-full max-w-[620px] rounded-[32px] border border-[#E8DFDB] bg-gradient-to-br from-[#FBF4F0] via-[#F4DFE5]/65 to-[#EED4DC] p-4 shadow-[0_32px_64px_-16px_rgba(69,9,30,0.20)] sm:p-7"
      style={{ perspective: '1200px' }}
    >
      {/* Selective WebGL Ambient Depth Layer */}
      <Suspense fallback={null}>
        <HeroWebGLBackdrop />
      </Suspense>

      {/* Ambient Top Bar */}
      <div className="relative z-10 mb-4 flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/85 px-3 py-1 text-[11px] font-semibold text-[#24171C] shadow-xs backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-[#27845C]" aria-hidden="true" />
          Interactive 3D Workspace · Demo Preview
        </div>
        <button
          type="button"
          onClick={() => setStep(7)}
          aria-label="Replay ecosystem animation"
          className="inline-flex items-center gap-1 rounded-full border border-white/70 bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-[#6F6065] transition hover:text-[#970D38]"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          Live Sync
        </button>
      </div>

      {/* 3D Layered Ecosystem Scene */}
      <div
        className="relative z-10 transition-transform duration-300 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: prefersReduced
            ? undefined
            : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        {/* SVG Connecting Signal Lines */}
        <svg
          aria-hidden="true"
          viewBox="0 0 560 400"
          className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
        >
          <path
            d="M 270 155 C 340 155, 360 85, 420 85"
            fill="none"
            stroke="#970D38"
            strokeOpacity={step >= 4 ? 0.35 : 0.1}
            strokeWidth="2"
            strokeDasharray="5 5"
          />
          <path
            d="M 285 260 C 350 260, 365 305, 425 305"
            fill="none"
            stroke="#27845C"
            strokeOpacity={step >= 5 ? 0.45 : 0.1}
            strokeWidth="2"
            strokeDasharray="5 5"
          />
        </svg>

        <div className="grid gap-4 sm:grid-cols-12">
          {/* Primary Main Booking Calendar Card */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="rounded-2xl border border-[#E8DFDB] bg-white p-4 shadow-[0_24px_48px_rgba(69,9,30,0.14)] sm:col-span-7 sm:p-5"
            style={{ transform: 'translateZ(26px)' }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#970D38] text-xs font-bold text-white">
                  SD
                </div>
                <div>
                  <p className="text-xs font-bold text-[#24171C]">meeticulous.com/you</p>
                  <p className="text-[11px] text-[#6F6065]">Strategy Consultation · 45 min</p>
                </div>
              </div>
              <span className="rounded-full bg-[#F4DFE5] px-2.5 py-0.5 text-[11px] font-bold text-[#970D38] tabular-nums">
                ₹1,499
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.1em] text-[#6F6065]">
              <span>December 2026</span>
              <span className="inline-flex items-center gap-1 text-[#27845C]">
                <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                GCal Synced
              </span>
            </div>

            {/* Interactive Date Grid */}
            <div className="mt-2.5 grid grid-cols-7 gap-1.5 text-center text-xs tabular-nums">
              {DAYS.map(({ d, status }) => {
                const isSelected = selectedDay === d && step >= 3
                const isDisabled = status === 'past' || status === 'off'
                return (
                  <button
                    key={d}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => {
                      setSelectedDay(d)
                      setStep(7)
                    }}
                    className={`rounded-lg py-1.5 font-semibold transition-all ${
                      isSelected
                        ? 'bg-[#970D38] text-white shadow-sm scale-105'
                        : status === 'booked'
                          ? 'bg-[#F6EFE7] text-[#970D38]/70'
                          : isDisabled
                            ? 'text-[#6F6065]/35 cursor-not-allowed'
                            : 'bg-[#FCF9F5] text-[#24171C] hover:bg-[#F4DFE5]'
                    }`}
                  >
                    {d}
                  </button>
                )
              })}
            </div>

            {/* Time Slot Selector */}
            <div className="mt-3.5 border-t border-[#E8DFDB] pt-3">
              <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold text-[#6F6065]">
                <Clock className="h-3.5 w-3.5 text-[#970D38]" aria-hidden="true" />
                Available IST Slots · Dec {selectedDay}
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {SLOTS.map((slot) => {
                  const active = selectedSlot === slot && step >= 2
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => {
                        setSelectedSlot(slot)
                        setStep(7)
                      }}
                      className={`rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold tabular-nums transition-all ${
                        active
                          ? 'border-[#970D38] bg-[#970D38] text-white shadow-xs'
                          : 'border-[#E8DFDB] bg-[#FCF9F5] text-[#24171C] hover:border-[#970D38]/40'
                      }`}
                    >
                      {slot}
                    </button>
                  )
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Layered Floating Product Stack */}
          <div className="flex flex-col justify-between gap-3 sm:col-span-5">
            {/* Floating Booking Confirmation Card */}
            <motion.div
              animate={{
                opacity: step >= 4 ? 1 : 0.35,
                y: step >= 4 ? 0 : 10,
                scale: step >= 4 ? 1 : 0.97,
              }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl border border-[#E8DFDB] bg-white p-3.5 shadow-[0_18px_36px_rgba(36,23,28,0.10)]"
              style={{ transform: 'translateZ(42px)' }}
            >
              <div className="flex items-start gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F4DFE5] text-[11px] font-bold text-[#970D38]">
                  PS
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <p className="truncate text-xs font-bold text-[#24171C]">Booking Confirmed</p>
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#27845C]" aria-hidden="true" />
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#6F6065]">
                    Dec {selectedDay} · {selectedSlot} IST
                  </p>
                  <span className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-[#FCF9F5] px-2 py-0.5 text-[10px] font-semibold text-[#970D38]">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Google Meet Ready
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Floating UPI Payment Confirmation */}
            <motion.div
              animate={{
                opacity: step >= 5 ? 1 : 0.3,
                y: step >= 5 ? 0 : 12,
              }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl border border-[#45091E]/10 bg-[#45091E] p-3.5 text-white shadow-[0_20px_40px_rgba(69,9,30,0.28)]"
              style={{ transform: 'translateZ(52px)' }}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#C6A46C]">
                  <IndianRupee className="h-3 w-3" aria-hidden="true" />
                  Razorpay UPI Demo
                </span>
                <span className="rounded-full bg-[#27845C] px-2 py-0.5 text-[10px] font-bold text-white">
                  Paid
                </span>
              </div>
              <p className="mt-1.5 text-lg font-extrabold tracking-tight tabular-nums">₹1,499</p>
              <p className="text-[11px] text-[#F4DFE5]/80">0% Meeticulous commission (Pro)</p>
            </motion.div>

            {/* Live Updating Sample Analytics Tile */}
            <motion.div
              animate={{
                opacity: step >= 6 ? 1 : 0.4,
                y: step >= 6 ? 0 : 10,
              }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl border border-[#E8DFDB] bg-white p-3.5 shadow-md"
              style={{ transform: 'translateZ(30px)' }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#6F6065]">
                  Sample Revenue
                </span>
                <TrendingUp className="h-3.5 w-3.5 text-[#27845C]" aria-hidden="true" />
              </div>
              <p className="mt-1 text-base font-extrabold text-[#24171C] tabular-nums">
                {sampleRevenue}
              </p>
              <div className="mt-2 flex h-9 items-end gap-1.5">
                {chartHeights.map((h, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-t-sm transition-all duration-500 ${
                      i === chartHeights.length - 1 ? 'bg-[#970D38]' : 'bg-[#F4DFE5]'
                    }`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Floating WhatsApp & Email Reminder Notification Pill */}
        <motion.div
          animate={{
            opacity: step >= 7 ? 1 : 0.25,
            y: step >= 7 ? 0 : 14,
          }}
          transition={{ duration: 0.5 }}
          className="mt-3.5 flex items-center justify-between gap-3 rounded-2xl border border-[#E8DFDB] bg-white/95 px-4 py-3 shadow-lg backdrop-blur-sm"
          style={{ transform: 'translateZ(46px)' }}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#27845C]/12 text-[#27845C]">
              <BellRing className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#24171C]">
                24h &amp; 1h WhatsApp + Email Reminders Armed
              </p>
              <p className="text-[11px] text-[#6F6065]">
                Zero manual follow-ups · Automatic calendar invite sent
              </p>
            </div>
          </div>
          <span className="hidden rounded-full bg-[#FCF9F5] px-2.5 py-1 text-[10px] font-bold text-[#27845C] sm:inline-block">
            Active
          </span>
        </motion.div>
      </div>
    </div>
  )
}
