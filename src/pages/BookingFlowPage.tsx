import React, { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  IndianRupee,
  Lock,
  RotateCcw,
  ShieldCheck,
  Video,
} from 'lucide-react'
import { ALL_MARKETPLACE_SERVICES, getServiceByHostAndSlug } from '../data/experts'
import { formatINR } from '../utils/format'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionEyebrow } from '../components/ui/MotionReveal'

const BOOKING_DATES = [
  { iso: '2026-12-15', label: 'Tue, Dec 15', available: true },
  { iso: '2026-12-16', label: 'Wed, Dec 16', available: true },
  { iso: '2026-12-17', label: 'Thu, Dec 17', available: true },
  { iso: '2026-12-18', label: 'Fri, Dec 18', available: true },
  { iso: '2026-12-19', label: 'Sat, Dec 19', available: false },
  { iso: '2026-12-21', label: 'Mon, Dec 21', available: true },
]

const TIME_SLOTS = [
  { time: '09:30 AM', available: false },
  { time: '10:30 AM', available: true },
  { time: '12:00 PM', available: true },
  { time: '02:30 PM', available: false },
  { time: '04:00 PM', available: true },
  { time: '05:30 PM', available: true },
]

export const BookingFlowPage: React.FC = () => {
  const { username, serviceSlug } = useParams<{ username?: string; serviceSlug?: string }>()
  const initialRow = useMemo(() => {
    if (username && serviceSlug) {
      return getServiceByHostAndSlug(username, serviceSlug) || ALL_MARKETPLACE_SERVICES[0]
    }
    return ALL_MARKETPLACE_SERVICES.find((r) => r.service.priceInr > 0) || ALL_MARKETPLACE_SERVICES[0]
  }, [username, serviceSlug])

  const [step, setStep] = useState<number>(username && serviceSlug ? 2 : 1)
  const [selectedKey, setSelectedKey] = useState<string>(
    `${initialRow.host.username}/${initialRow.service.slug}`,
  )
  const [selectedDate, setSelectedDate] = useState<string>('2026-12-16')
  const [selectedSlot, setSelectedSlot] = useState<string>('10:30 AM')
  const [guestName, setGuestName] = useState('')
  const [guestEmail, setGuestEmail] = useState('')
  const [guestPhone, setGuestPhone] = useState('')
  const [guestState, setGuestState] = useState('Maharashtra')
  const [notes, setNotes] = useState('')
  const [paymentMethod, setPaymentMethod] = useState<'UPI QR' | 'GPay / PhonePe' | 'Card'>('UPI QR')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [confirmedId, setConfirmedId] = useState<string | null>(null)

  const activeRow =
    ALL_MARKETPLACE_SERVICES.find(
      (r) => `${r.host.username}/${r.service.slug}` === selectedKey,
    ) || ALL_MARKETPLACE_SERVICES[0]

  const { host, service } = activeRow
  const platformFee = service.priceInr >= 300 ? 10 : 0
  const totalPayable = service.priceInr + platformFee

  const validateGuestInfo = () => {
    const nextErrors: Record<string, string> = {}
    if (!guestName.trim() || guestName.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())) {
      nextErrors.email = 'Please enter a valid email address for calendar confirmation.'
    }
    if (!/^[6-9]\d{9}$/.test(guestPhone.replace(/\D/g, '').slice(-10))) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.'
    }
    if (!selectedDate) {
      nextErrors.date = 'Please pick an available date.'
    }
    if (!selectedSlot) {
      nextErrors.slot = 'Please pick an available time slot.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateGuestInfo()) {
      setStep(4)
      return
    }
    setIsSubmitting(true)
    window.setTimeout(() => {
      setIsSubmitting(false)
      setConfirmedId(`MT-DEMO-${Math.floor(100000 + Math.random() * 899999)}`)
      setStep(6)
    }, 650)
  }

  const resetDemo = () => {
    setConfirmedId(null)
    setStep(1)
    setErrors({})
  }

  const stepLabels = [
    '1. Service',
    '2. Date & Slot',
    '3. Your Details',
    '4. Review & Checkout',
    '5. Confirmed',
  ]

  return (
    <main id="main-content">
      <PageMeta
        title="Interactive Booking & Simulated Checkout Demo"
        description="Step through the complete Meeticulous appointment booking flow: pick a service, date, IST slot, validate details, and test simulated UPI checkout."
      />

      <section className="border-b border-[#E8DFDB] bg-editorial-grid py-12 sm:py-16">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <SectionEyebrow>Interactive Booking Demonstration</SectionEyebrow>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#24171C] sm:text-5xl">
                Experience the guest booking flow.
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-[#6F6065] sm:text-base">
                Demo environment only — validates inputs and simulates Razorpay UPI checkout without creating real appointments or charging money.
              </p>
            </div>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E8DFDB] bg-white px-4 py-2 text-xs font-bold text-[#24171C] hover:border-[#970D38]"
            >
              Browse all experts
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Stepper Indicator */}
          <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {stepLabels.map((lbl, idx) => {
              const targetStep = idx + 1
              const active = step === targetStep || (step === 6 && targetStep === 5)
              const completed = step > targetStep || (step === 6 && targetStep <= 5)
              return (
                <div
                  key={lbl}
                  className={`rounded-2xl border px-3 py-2.5 text-xs font-bold transition ${
                    active
                      ? 'border-[#970D38] bg-[#970D38] text-white'
                      : completed
                        ? 'border-[#27845C]/40 bg-[#EAF6F0] text-[#27845C]'
                        : 'border-[#E8DFDB] bg-white text-[#6F6065]'
                  }`}
                >
                  {lbl}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Main Interactive Flow */}
            <div className="rounded-[28px] border border-[#E8DFDB] bg-white p-6 shadow-xs lg:col-span-8 sm:p-8">
              {/* Step 1: Select Service */}
              {step === 1 && (
                <div>
                  <h2 className="text-2xl font-extrabold text-[#24171C]">
                    Step 1: Choose a service to book
                  </h2>
                  <p className="mt-1 text-sm text-[#6F6065]">
                    Select from verified services offered by Meeticulous hosts.
                  </p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {ALL_MARKETPLACE_SERVICES.slice(0, 8).map((row) => {
                      const key = `${row.host.username}/${row.service.slug}`
                      const chosen = selectedKey === key
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setSelectedKey(key)}
                          className={`rounded-2xl border p-4 text-left transition ${
                            chosen
                              ? 'border-[#970D38] bg-[#F4DFE5]/40 shadow-xs'
                              : 'border-[#E8DFDB] bg-[#FCF9F5] hover:bg-white'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-xs font-bold text-[#970D38]">
                              {row.host.name}
                            </span>
                            <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-extrabold text-[#24171C] tabular-nums shadow-xs">
                              {row.service.priceInr === 0
                                ? 'Free'
                                : formatINR(row.service.priceInr)}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm font-bold text-[#24171C]">
                            {row.service.title}
                          </p>
                          <p className="mt-1 text-xs text-[#6F6065] tabular-nums">
                            {row.service.durationMinutes} min · {row.service.mode}
                          </p>
                        </button>
                      )
                    })}
                  </div>
                  <div className="mt-6 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#970D38] px-6 py-3 text-sm font-bold text-white hover:bg-[#720B2D]"
                    >
                      Continue to Date &amp; Time
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Select Date & Time Slot */}
              {step === 2 && (
                <div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#6F6065] hover:text-[#970D38]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Change service
                  </button>
                  <h2 className="mt-3 text-2xl font-extrabold text-[#24171C]">
                    Step 2: Select date &amp; time slot (IST)
                  </h2>
                  <p className="mt-1 text-sm text-[#6F6065]">
                    Unavailable dates and already-booked slots are disabled automatically.
                  </p>

                  <div className="mt-6">
                    <p className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6F6065]">
                      <Calendar className="h-3.5 w-3.5 text-[#970D38]" aria-hidden="true" />
                      Available Dates
                    </p>
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {BOOKING_DATES.map((d) => (
                        <button
                          key={d.iso}
                          type="button"
                          disabled={!d.available}
                          onClick={() => setSelectedDate(d.iso)}
                          className={`rounded-2xl border p-3 text-left text-xs font-bold transition ${
                            !d.available
                              ? 'cursor-not-allowed border-[#E8DFDB] bg-[#FCF9F5] text-[#6F6065]/45 line-through'
                              : selectedDate === d.iso
                                ? 'border-[#970D38] bg-[#970D38] text-white'
                                : 'border-[#E8DFDB] bg-[#FCF9F5] text-[#24171C] hover:border-[#970D38]'
                          }`}
                        >
                          {d.label}
                          {!d.available && <span className="block text-[10px]">Unavailable</span>}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6">
                    <p className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6F6065]">
                      <Clock className="h-3.5 w-3.5 text-[#970D38]" aria-hidden="true" />
                      Open IST Slots for {selectedDate}
                    </p>
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot.time}
                          type="button"
                          disabled={!slot.available}
                          onClick={() => setSelectedSlot(slot.time)}
                          className={`rounded-xl border px-3.5 py-2.5 text-xs font-bold tabular-nums transition ${
                            !slot.available
                              ? 'cursor-not-allowed border-[#E8DFDB] bg-[#FCF9F5] text-[#6F6065]/40 line-through'
                              : selectedSlot === slot.time
                                ? 'border-[#970D38] bg-[#970D38] text-white'
                                : 'border-[#E8DFDB] bg-white text-[#24171C] hover:border-[#970D38]'
                          }`}
                        >
                          {slot.time} {!slot.available && '· Booked'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#970D38] px-6 py-3 text-sm font-bold text-white hover:bg-[#720B2D]"
                    >
                      Enter Booking Details
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Enter Required Guest Details */}
              {step === 3 && (
                <div>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#6F6065] hover:text-[#970D38]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Change date or slot
                  </button>
                  <h2 className="mt-3 text-2xl font-extrabold text-[#24171C]">
                    Step 3: Guest details
                  </h2>
                  <p className="mt-1 text-sm text-[#6F6065]">
                    Fields marked with * are required for booking confirmation &amp; reminders.
                  </p>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="bk-name" className="block text-xs font-bold text-[#24171C]">
                        Full name *
                      </label>
                      <input
                        id="bk-name"
                        type="text"
                        required
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="e.g. Rohan Kulkarni"
                        className="mt-1.5 w-full rounded-xl border border-[#D9CBD0] bg-[#FCF9F5] px-3.5 py-2.5 text-sm text-[#24171C]"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs font-semibold text-[#970D38]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="bk-email" className="block text-xs font-bold text-[#24171C]">
                        Email address *
                      </label>
                      <input
                        id="bk-email"
                        type="email"
                        required
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        placeholder="rohan@example.com"
                        className="mt-1.5 w-full rounded-xl border border-[#D9CBD0] bg-[#FCF9F5] px-3.5 py-2.5 text-sm text-[#24171C]"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-semibold text-[#970D38]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="bk-phone" className="block text-xs font-bold text-[#24171C]">
                        Indian mobile number (10 digits) *
                      </label>
                      <input
                        id="bk-phone"
                        type="tel"
                        required
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        placeholder="9876543210"
                        className="mt-1.5 w-full rounded-xl border border-[#D9CBD0] bg-[#FCF9F5] px-3.5 py-2.5 text-sm text-[#24171C]"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-semibold text-[#970D38]">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="bk-state" className="block text-xs font-bold text-[#24171C]">
                        State (for GST invoice)
                      </label>
                      <select
                        id="bk-state"
                        value={guestState}
                        onChange={(e) => setGuestState(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#D9CBD0] bg-[#FCF9F5] px-3.5 py-2.5 text-sm text-[#24171C]"
                      >
                        <option>Maharashtra</option>
                        <option>Karnataka</option>
                        <option>Delhi</option>
                        <option>Odisha</option>
                        <option>Tamil Nadu</option>
                        <option>Gujarat</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="bk-notes" className="block text-xs font-bold text-[#24171C]">
                        Session notes (optional)
                      </label>
                      <textarea
                        id="bk-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Share context or links ahead of the call..."
                        className="mt-1.5 w-full rounded-xl border border-[#D9CBD0] bg-[#FCF9F5] px-3.5 py-2.5 text-sm text-[#24171C]"
                      />
                    </div>
                  </div>

                  <div className="mt-6 flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        if (validateGuestInfo()) setStep(4)
                      }}
                      className="inline-flex items-center gap-2 rounded-full bg-[#970D38] px-6 py-3 text-sm font-bold text-white hover:bg-[#720B2D]"
                    >
                      Review &amp; Simulated Checkout
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 4 & 5: Review Summary + Simulated Payment */}
              {step === 4 && (
                <form onSubmit={handleCheckoutSubmit}>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#6F6065] hover:text-[#970D38]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Edit guest details
                  </button>
                  <h2 className="mt-3 text-2xl font-extrabold text-[#24171C]">
                    Step 4: Review &amp; Simulated Checkout
                  </h2>

                  <div className="mt-5 rounded-2xl border border-[#E8DFDB] bg-[#FCF9F5] p-5 text-sm">
                    <p className="font-bold text-[#24171C]">
                      {service.title} with {host.name}
                    </p>
                    <p className="mt-1 text-xs text-[#6F6065]">
                      {selectedDate} at {selectedSlot} IST · {service.durationMinutes} min ·{' '}
                      {service.mode}
                    </p>
                    <p className="mt-2 text-xs text-[#24171C]">
                      Guest: <strong>{guestName}</strong> ({guestEmail} · {guestPhone})
                    </p>
                  </div>

                  {service.priceInr > 0 && (
                    <div className="mt-5">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#6F6065]">
                        Select Demo Payment Method
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {(['UPI QR', 'GPay / PhonePe', 'Card'] as const).map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setPaymentMethod(m)}
                            className={`rounded-xl border px-4 py-2 text-xs font-bold ${
                              paymentMethod === m
                                ? 'border-[#970D38] bg-[#F4DFE5] text-[#970D38]'
                                : 'border-[#E8DFDB] bg-white text-[#24171C]'
                            }`}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-6 rounded-2xl border border-[#C6A46C]/45 bg-[#FCF9F5] p-4 text-xs text-[#6F6065]">
                    <Lock className="mr-1.5 inline h-3.5 w-3.5 text-[#970D38]" aria-hidden="true" />
                    <strong>Simulation Notice:</strong> Clicking confirm below demonstrates the booking confirmation state locally. No real Razorpay payment or calendar appointment is created.
                  </div>

                  <div className="mt-6 flex justify-end">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 rounded-full bg-[#970D38] px-7 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#720B2D] disabled:opacity-60"
                    >
                      {isSubmitting
                        ? 'Confirming demo booking…'
                        : service.priceInr === 0
                          ? 'Confirm Free Demo Booking'
                          : `Simulate Pay ${formatINR(totalPayable)} & Confirm`}
                    </button>
                  </div>
                </form>
              )}

              {/* Step 6: Confirmed Receipt */}
              {step === 6 && confirmedId && (
                <div role="status" className="text-center sm:py-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF6F0] text-[#27845C]">
                    <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                  </div>
                  <span className="mt-4 inline-block rounded-full bg-[#F4DFE5] px-3 py-1 text-xs font-bold text-[#970D38] tabular-nums">
                    Demo Booking ID: {confirmedId}
                  </span>
                  <h2 className="mt-3 text-3xl font-extrabold text-[#24171C]">
                    Demo Booking Confirmed!
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-sm text-[#6F6065]">
                    Your demonstration booking for <strong>{service.title}</strong> with{' '}
                    <strong>{host.name}</strong> on <strong>{selectedDate}</strong> at{' '}
                    <strong>{selectedSlot} IST</strong> is ready. No real transaction or appointment was created.
                  </p>

                  <div className="mx-auto mt-6 max-w-md rounded-2xl border border-[#E8DFDB] bg-[#FCF9F5] p-4 text-left text-xs space-y-1.5 tabular-nums">
                    <div className="flex justify-between">
                      <span className="text-[#6F6065]">Guest</span>
                      <span className="font-bold text-[#24171C]">{guestName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6F6065]">Simulated Payment</span>
                      <span className="font-bold text-[#27845C]">
                        {service.priceInr === 0
                          ? 'Free Service'
                          : `${formatINR(totalPayable)} (${paymentMethod})`}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6F6065]">Reminders</span>
                      <span className="font-bold text-[#24171C]">24h &amp; 1h Demo Armed</span>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={resetDemo}
                      className="inline-flex items-center gap-2 rounded-full bg-[#970D38] px-6 py-3 text-sm font-bold text-white hover:bg-[#720B2D]"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      Book Another Demo
                    </button>
                    <Link
                      to={`/${host.username}`}
                      className="rounded-full border border-[#E8DFDB] bg-white px-6 py-3 text-sm font-bold text-[#24171C]"
                    >
                      View {host.name}’s Profile
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Right Sticky Booking Summary */}
            <aside className="rounded-[28px] border border-[#E8DFDB] bg-white p-6 shadow-xs lg:sticky lg:top-24 lg:col-span-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#970D38]">
                Selected Session Summary
              </p>
              <h3 className="mt-2 text-lg font-bold text-[#24171C]">{service.title}</h3>
              <p className="text-xs font-medium text-[#6F6065]">
                Hosted by {host.name} · {host.location}
              </p>

              <div className="mt-4 space-y-2 border-y border-[#E8DFDB] py-4 text-xs">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[#6F6065]">
                    <Clock className="h-3.5 w-3.5 text-[#970D38]" aria-hidden="true" />
                    Duration
                  </span>
                  <span className="font-bold text-[#24171C] tabular-nums">
                    {service.durationMinutes} min
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[#6F6065]">
                    <Video className="h-3.5 w-3.5 text-[#27845C]" aria-hidden="true" />
                    Format
                  </span>
                  <span className="font-bold text-[#24171C]">{service.mode}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[#6F6065]">
                    <Calendar className="h-3.5 w-3.5 text-[#970D38]" aria-hidden="true" />
                    Selected Slot
                  </span>
                  <span className="font-bold text-[#24171C] tabular-nums">
                    {selectedDate} · {selectedSlot}
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-1.5 text-xs tabular-nums">
                <div className="flex justify-between text-[#6F6065]">
                  <span>Service fee</span>
                  <span className="font-semibold text-[#24171C]">
                    {service.priceInr === 0 ? 'Free' : formatINR(service.priceInr)}
                  </span>
                </div>
                <div className="flex justify-between text-[#6F6065]">
                  <span>Platform Fee (≥₹300)</span>
                  <span className="font-semibold text-[#24171C]">{formatINR(platformFee)}</span>
                </div>
                <div className="flex justify-between border-t border-[#E8DFDB] pt-2.5 text-base font-extrabold text-[#24171C]">
                  <span>Total (Demo)</span>
                  <span className="text-[#970D38] inline-flex items-center">
                    <IndianRupee className="h-3.5 w-3.5" aria-hidden="true" />
                    {service.priceInr === 0 ? '0' : totalPayable.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <p className="mt-4 flex items-start gap-2 rounded-xl bg-[#FCF9F5] p-3 text-[11px] text-[#6F6065]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#27845C]" aria-hidden="true" />
                <span>
                  24h+ cancellation refunds 100% of service price automatically on live Meeticulous bookings.
                </span>
              </p>
            </aside>
          </div>
        </div>
      </section>
    </main>
  )
}
