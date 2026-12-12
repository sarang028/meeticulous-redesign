import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Info, Sparkles } from 'lucide-react'
import { formatINR } from '../utils/format'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionEyebrow } from '../components/ui/MotionReveal'

const COMPARISON_GROUPS = [
  {
    group: 'Price & Commission',
    rows: [
      { feature: 'Monthly / Yearly price (GST incl.)', starter: '₹0 forever', pro: '₹199/mo or ₹1,199/yr (Founding ₹899/yr)' },
      { feature: 'Commission on appointments', starter: '9%', pro: '0%, no monthly limit' },
      { feature: 'Commission on digital products, courses & memberships', starter: '12% (everything included)', pro: '6% (everything included)' },
      { feature: 'Guest Platform Fee (on appointments ≥ ₹300)', starter: '₹10 flat (GST incl.)', pro: '₹10 flat (GST incl.)' },
    ],
  },
  {
    group: 'Selling & Scheduling',
    rows: [
      { feature: 'Booking page + custom URL', starter: 'Yes', pro: 'Yes' },
      { feature: 'Paid services, bookings & digital products', starter: 'Unlimited', pro: 'Unlimited' },
      { feature: 'Free (₹0) services', starter: 'Up to 2 free services', pro: 'Unlimited' },
      { feature: 'Service categories', starter: '1 primary profession', pro: 'Unlimited' },
      { feature: 'Two-way Google Calendar + Google Meet', starter: 'Yes', pro: 'Yes' },
    ],
  },
  {
    group: 'Reminders, CRM & Intelligence',
    rows: [
      { feature: 'WhatsApp & email confirmations + 24h/1h reminders', starter: 'WhatsApp 60 days free, then email', pro: 'Always WhatsApp + email' },
      { feature: 'Guest self-reschedule + WhatsApp alert', starter: 'Host reschedules', pro: 'Yes (1st reschedule free)' },
      { feature: 'Client CRM & export', starter: '50 most recent clients', pro: 'Everyone, forever + export' },
      { feature: 'Day-3 & Day-21 rebook automation', starter: 'Day-3 only', pro: 'Day-3 + Day-21 automation' },
      { feature: 'Creator Intelligence & booking caps', starter: 'No', pro: 'Yes' },
      { feature: 'Page colours & social links', starter: '4 colours · 4 links', pro: '18 colours · All 15 links' },
    ],
  },
]

export const PricingPage: React.FC = () => {
  const [billing, setBilling] = useState<'annual' | 'monthly'>('annual')
  const [monthlyVolume, setMonthlyVolume] = useState(12000)

  const starterFee = Math.round(monthlyVolume * 0.09)
  const proMonthlyCost = billing === 'annual' ? 100 : 199
  const monthlySavingsOnPro = starterFee - proMonthlyCost

  return (
    <main id="main-content">
      <PageMeta
        title="Pricing — Free Starter vs Pro (0% Appointment Commission)"
        description="Transparent verified pricing from Meeticulous: Starter (₹0 forever) and Pro (₹199/month or ₹1,199/year, GST included) with 0% commission on appointments."
      />

      <section className="border-b border-[#E8DFDB] bg-editorial-grid py-14 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <SectionEyebrow>Official Verified Plans · GST Included</SectionEyebrow>
            <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.035em] text-[#24171C] sm:text-6xl">
              Your time.{' '}
              <span className="font-editorial italic font-normal text-[#970D38]">
                Zero surprise cuts.
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#6F6065] sm:text-lg">
              Start free forever on Starter, and upgrade to Pro only when 0% appointment commission saves you more than ₹1,199/year (around ₹1,110/month in bookings).
            </p>

            {/* Billing Toggle */}
            <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#E8DFDB] bg-white p-1.5 shadow-xs">
              <button
                type="button"
                onClick={() => setBilling('annual')}
                className={`rounded-full px-5 py-2 text-xs font-bold transition ${
                  billing === 'annual' ? 'bg-[#970D38] text-white' : 'text-[#6F6065]'
                }`}
              >
                Yearly (50% off · ₹1,199/yr)
              </button>
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`rounded-full px-5 py-2 text-xs font-bold transition ${
                  billing === 'monthly' ? 'bg-[#970D38] text-white' : 'text-[#6F6065]'
                }`}
              >
                Monthly (₹199/mo)
              </button>
            </div>
          </div>

          {/* Plan Cards */}
          <div className="mx-auto mt-12 grid max-w-5xl gap-7 md:grid-cols-2">
            {/* Starter */}
            <article className="flex flex-col justify-between rounded-[30px] border border-[#E8DFDB] bg-white p-8 shadow-xs">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6F6065]">
                  Starter
                </p>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-5xl font-extrabold text-[#24171C] tabular-nums">₹0</span>
                  <span className="text-sm font-medium text-[#6F6065]">free forever</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#6F6065]">
                  A complete booking page with real Razorpay UPI payments—not a trial. Commission applies only when you get paid.
                </p>

                <ul className="mt-6 space-y-3 border-t border-[#E8DFDB] pt-6 text-sm text-[#24171C]">
                  {[
                    '9% commission on paid appointments',
                    '12% all-in on digital products, courses & memberships',
                    'Unlimited paid services & digital products',
                    'Up to 2 free (₹0) discovery services',
                    'WhatsApp reminders free for 60 days, then email',
                    '50 most recent clients in CRM',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#27845C]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/booking"
                className="mt-8 block rounded-full border border-[#D9CBD0] bg-[#FCF9F5] py-3.5 text-center text-sm font-bold text-[#24171C] transition hover:border-[#970D38]"
              >
                Try Starter Experience
              </Link>
            </article>

            {/* Pro */}
            <article className="relative flex flex-col justify-between rounded-[30px] border-2 border-[#970D38] bg-[#45091E] p-8 text-white shadow-[0_24px_56px_rgba(69,9,30,0.25)]">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#C6A46C]">
                    Pro Plan
                  </p>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#970D38] px-3 py-1 text-[11px] font-bold text-white">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    0% Appointment Cut
                  </span>
                </div>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-5xl font-extrabold text-white tabular-nums">
                    {billing === 'annual' ? '₹1,199' : '₹199'}
                  </span>
                  <span className="text-sm text-[#F4DFE5]/80">
                    /{billing === 'annual' ? 'year' : 'month'} · GST included
                  </span>
                </div>
                {billing === 'annual' && (
                  <p className="mt-1 text-xs font-semibold text-[#C6A46C]">
                    Founding spots open at ₹899/year locked for life (per live Meeticulous pricing).
                  </p>
                )}

                <p className="mt-3 text-sm leading-relaxed text-[#F4DFE5]/85">
                  Take appointment commission to 0% with no monthly cap, plus full Client CRM, guest self-reschedule, Day-21 automation, and Creator Intelligence.
                </p>

                <ul className="mt-6 space-y-3 border-t border-white/15 pt-6 text-sm text-white">
                  {[
                    '0% Meeticulous commission on appointments (unlimited)',
                    '6% all-in on digital products, courses & memberships',
                    'Unlimited free (₹0) services & service categories',
                    'Always-on WhatsApp + email reminders & reschedule alerts',
                    'Full Client CRM, export & Day-21 rebook automation',
                    'Creator Intelligence, booking caps & 18 brand colours',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A46C]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/earnings-calculator"
                className="mt-8 flex items-center justify-center gap-2 rounded-full bg-white py-3.5 text-sm font-bold text-[#970D38] transition hover:bg-[#F4DFE5]"
              >
                Calculate Your Exact Net Earnings
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Interactive Break-Even Estimator */}
      <section className="border-b border-[#E8DFDB] bg-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-[28px] border border-[#E8DFDB] bg-[#FCF9F5] p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold text-[#24171C]">
              Quick Starter vs. Pro break-even check
            </h2>
            <p className="mt-1 text-sm text-[#6F6065]">
              Slide your monthly appointment bookings to see whether Starter or Pro leaves you with more.
            </p>

            <label className="mt-5 block text-xs font-bold text-[#24171C]">
              Monthly appointment revenue:{' '}
              <span className="text-[#970D38] tabular-nums">{formatINR(monthlyVolume)}</span>
              <input
                type="range"
                min={500}
                max={100000}
                step={500}
                value={monthlyVolume}
                onChange={(e) => setMonthlyVolume(Number(e.target.value))}
                className="mt-2 w-full accent-[#970D38]"
              />
            </label>

            <div className="mt-5 grid gap-4 sm:grid-cols-3 text-sm tabular-nums">
              <div className="rounded-2xl border border-[#E8DFDB] bg-white p-4">
                <p className="text-xs text-[#6F6065]">Starter 9% commission</p>
                <p className="mt-1 text-xl font-extrabold text-[#24171C]">{formatINR(starterFee)}/mo</p>
              </div>
              <div className="rounded-2xl border border-[#E8DFDB] bg-white p-4">
                <p className="text-xs text-[#6F6065]">Pro subscription equivalent</p>
                <p className="mt-1 text-xl font-extrabold text-[#970D38]">{formatINR(proMonthlyCost)}/mo</p>
              </div>
              <div className="rounded-2xl border border-[#27845C]/30 bg-[#EAF6F0] p-4">
                <p className="text-xs text-[#27845C]">
                  {monthlySavingsOnPro >= 0 ? 'Monthly savings with Pro' : 'Starter stays cheaper by'}
                </p>
                <p className="mt-1 text-xl font-extrabold text-[#27845C]">
                  {formatINR(Math.abs(monthlySavingsOnPro))}/mo
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Feature Comparison Table */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="text-2xl font-extrabold text-[#24171C] sm:text-3xl">
            Full side-by-side comparison
          </h2>
          <div className="mt-8 space-y-8">
            {COMPARISON_GROUPS.map((grp) => (
              <div key={grp.group} className="overflow-hidden rounded-2xl border border-[#E8DFDB] bg-white">
                <div className="border-b border-[#E8DFDB] bg-[#FCF9F5] px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#970D38]">
                  {grp.group}
                </div>
                <div className="divide-y divide-[#E8DFDB]">
                  {grp.rows.map((r) => (
                    <div
                      key={r.feature}
                      className="grid gap-2 px-5 py-3.5 text-xs sm:grid-cols-12 sm:items-center sm:text-sm"
                    >
                      <div className="font-semibold text-[#24171C] sm:col-span-6">{r.feature}</div>
                      <div className="text-[#6F6065] sm:col-span-3">{r.starter}</div>
                      <div className="font-bold text-[#970D38] sm:col-span-3">{r.pro}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 flex items-start gap-2 rounded-2xl border border-[#E8DFDB] bg-white p-4 text-xs text-[#6F6065]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#970D38]" aria-hidden="true" />
            <span>
              Transparent fees: Guests pay a flat ₹10 Platform Fee (₹8.47 + ₹1.53 GST) on appointments ≥ ₹300 (₹0 on products, courses, memberships, or appointments under ₹300). On appointments, Razorpay gateway fees (~2.4%) and statutory TDS/TCS apply separately.
            </span>
          </p>
        </div>
      </section>
    </main>
  )
}
