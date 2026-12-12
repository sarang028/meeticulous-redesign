import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ArrowRight, Calculator, IndianRupee, Receipt, RotateCcw, TrendingUp } from 'lucide-react'
import {
  calculateGST,
  calculateNoShowLoss,
  calculatePlanEarnings,
  formatINR,
} from '../utils/format'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionEyebrow } from '../components/ui/MotionReveal'

export const ToolsHubPage: React.FC = () => (
  <main id="main-content">
    <PageMeta
      title="Free Business Calculators for Indian Professionals"
      description="Estimate missed appointment revenue, calculate inclusive or exclusive GST, and compare Starter vs Pro net take-home earnings."
    />

    <section className="border-b border-[#E8DFDB] bg-editorial-grid py-14 sm:py-18">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <SectionEyebrow>Free Business Tools</SectionEyebrow>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-[#24171C] sm:text-5xl">
          Honest calculators before you change a single price.
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[#6F6065] sm:text-lg">
          Live interactive tools built for Indian coaches, clinics, consultants, and creators.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              title: 'No-Show Cost Calculator',
              desc: 'Quantify monthly & annual revenue lost to missed appointments—and what automated reminders can recover.',
              href: '/tools/no-show-cost-calculator',
              icon: Calculator,
              tag: 'Attendance & Revenue',
            },
            {
              title: 'GST Tax Calculator',
              desc: 'Compute CGST, SGST, and IGST breakdowns for inclusive or exclusive service pricing in seconds.',
              href: '/tools/gst-calculator',
              icon: Receipt,
              tag: 'Invoicing & Tax',
            },
            {
              title: 'Earnings & Plan Calculator',
              desc: 'Compare exact annual take-home on Starter (9%) vs Pro (0% appointment commission) after gateway fees.',
              href: '/earnings-calculator',
              icon: TrendingUp,
              tag: 'Starter vs Pro',
            },
          ].map((tool) => {
            const Icon = tool.icon
            return (
              <Link
                key={tool.href}
                to={tool.href}
                className="group flex flex-col justify-between rounded-[26px] border border-[#E8DFDB] bg-white p-7 shadow-xs transition hover:-translate-y-1 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F4DFE5] text-[#970D38] transition group-hover:bg-[#970D38] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-[#FCF9F5] px-3 py-1 text-[11px] font-bold text-[#6F6065]">
                      {tool.tag}
                    </span>
                  </div>
                  <h2 className="mt-5 text-2xl font-bold text-[#24171C] group-hover:text-[#970D38]">
                    {tool.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#6F6065]">{tool.desc}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#970D38]">
                  Open calculator
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  </main>
)

export const NoShowCalculatorPage: React.FC = () => {
  const [monthlyAppointments, setMonthlyAppointments] = useState(40)
  const [avgValue, setAvgValue] = useState(1200)
  const [noShowRate, setNoShowRate] = useState(18)

  const { monthlyLoss, annualLoss, recoveredWithHalfDrop } = calculateNoShowLoss(
    monthlyAppointments,
    avgValue,
    noShowRate,
  )

  const chartData = [
    { name: 'Current Annual Loss', value: Math.round(annualLoss), fill: '#970D38' },
    { name: 'Saved (50% Drop)', value: Math.round(recoveredWithHalfDrop), fill: '#27845C' },
  ]

  const reset = () => {
    setMonthlyAppointments(40)
    setAvgValue(1200)
    setNoShowRate(18)
  }

  return (
    <main id="main-content">
      <PageMeta
        title="No-Show Cost Calculator"
        description="Calculate how much revenue missed appointments cost your clinic, studio, or consulting practice every month and year."
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionEyebrow>Free Calculator · Attendance Economics</SectionEyebrow>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#24171C] sm:text-5xl">
                No-Show Cost Calculator
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-[#6F6065] sm:text-base">
                Formula: Monthly loss = Monthly appointments × Average appointment value × No-show % ÷ 100.
              </p>
            </div>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E8DFDB] bg-white px-4 py-2 text-xs font-bold text-[#24171C] hover:border-[#970D38]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset defaults
            </button>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            {/* Inputs */}
            <div className="space-y-6 rounded-[28px] border border-[#E8DFDB] bg-white p-6 shadow-xs lg:col-span-5 sm:p-8">
              <div>
                <label htmlFor="ns-count" className="flex justify-between text-xs font-bold text-[#24171C]">
                  <span>Monthly appointments</span>
                  <span className="text-[#970D38] tabular-nums">{monthlyAppointments}</span>
                </label>
                <input
                  id="ns-count"
                  type="number"
                  min={0}
                  max={5000}
                  value={monthlyAppointments}
                  onChange={(e) => setMonthlyAppointments(Math.max(0, Number(e.target.value) || 0))}
                  className="mt-2 w-full rounded-xl border border-[#D9CBD0] bg-[#FCF9F5] px-3.5 py-2.5 text-sm font-semibold tabular-nums"
                />
                <input
                  aria-label="Monthly appointments slider"
                  type="range"
                  min={5}
                  max={250}
                  value={Math.min(250, monthlyAppointments)}
                  onChange={(e) => setMonthlyAppointments(Number(e.target.value))}
                  className="mt-2 w-full accent-[#970D38]"
                />
              </div>

              <div>
                <label htmlFor="ns-val" className="flex justify-between text-xs font-bold text-[#24171C]">
                  <span>Average appointment value (₹)</span>
                  <span className="text-[#970D38] tabular-nums">{formatINR(avgValue)}</span>
                </label>
                <input
                  id="ns-val"
                  type="number"
                  min={0}
                  max={200000}
                  value={avgValue}
                  onChange={(e) => setAvgValue(Math.max(0, Number(e.target.value) || 0))}
                  className="mt-2 w-full rounded-xl border border-[#D9CBD0] bg-[#FCF9F5] px-3.5 py-2.5 text-sm font-semibold tabular-nums"
                />
                <input
                  aria-label="Average appointment value slider"
                  type="range"
                  min={100}
                  max={10000}
                  step={100}
                  value={Math.min(10000, avgValue)}
                  onChange={(e) => setAvgValue(Number(e.target.value))}
                  className="mt-2 w-full accent-[#970D38]"
                />
              </div>

              <div>
                <label htmlFor="ns-rate" className="flex justify-between text-xs font-bold text-[#24171C]">
                  <span>No-show percentage (%)</span>
                  <span className="text-[#970D38] tabular-nums">{noShowRate}%</span>
                </label>
                <input
                  id="ns-rate"
                  type="number"
                  min={0}
                  max={100}
                  value={noShowRate}
                  onChange={(e) => setNoShowRate(Math.min(100, Math.max(0, Number(e.target.value) || 0)))}
                  className="mt-2 w-full rounded-xl border border-[#D9CBD0] bg-[#FCF9F5] px-3.5 py-2.5 text-sm font-semibold tabular-nums"
                />
                <input
                  aria-label="No-show rate slider"
                  type="range"
                  min={0}
                  max={60}
                  value={Math.min(60, noShowRate)}
                  onChange={(e) => setNoShowRate(Number(e.target.value))}
                  className="mt-2 w-full accent-[#970D38]"
                />
              </div>
            </div>

            {/* Results */}
            <div className="flex flex-col justify-between gap-6 rounded-[28px] border border-[#E8DFDB] bg-white p-6 shadow-xs lg:col-span-7 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E8DFDB] bg-[#FCF9F5] p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#6F6065]">
                    Monthly revenue loss
                  </p>
                  <p
                    data-testid="noshow-monthly"
                    className="mt-2 text-3xl font-extrabold text-[#970D38] tabular-nums"
                  >
                    {formatINR(monthlyLoss)}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E8DFDB] bg-[#45091E] p-5 text-white">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F4DFE5]/80">
                    Annual revenue loss
                  </p>
                  <p
                    data-testid="noshow-annual"
                    className="mt-2 text-3xl font-extrabold text-white tabular-nums"
                  >
                    {formatINR(annualLoss)}
                  </p>
                </div>
              </div>

              <div className="h-52 w-full" aria-label="Annual no-show loss vs potential recovery chart">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 10, right: 12, left: 10, bottom: 0 }}>
                    <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(v) => `₹${Math.round(Number(v) / 1000)}k`}
                    />
                    <Tooltip formatter={(val) => formatINR(Number(val ?? 0))} />
                    <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                      {chartData.map((entry) => (
                        <Cell key={entry.name} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#EAF6F0] p-4 text-xs text-[#27845C]">
                <span>
                  Cutting no-shows in half with upfront UPI &amp; reminders recovers{' '}
                  <strong className="tabular-nums">{formatINR(recoveredWithHalfDrop)}/year</strong>.
                </span>
                <Link to="/features/notifications" className="font-bold underline">
                  See 24h &amp; 1h reminders →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export const GstCalculatorPage: React.FC = () => {
  const [amount, setAmount] = useState(1000)
  const [rate, setRate] = useState(18)
  const [mode, setMode] = useState<'exclusive' | 'inclusive'>('exclusive')

  const { baseAmount, gstAmount, totalAmount, cgst, sgst } = calculateGST(amount, rate, mode)

  const reset = () => {
    setAmount(1000)
    setRate(18)
    setMode('exclusive')
  }

  return (
    <main id="main-content">
      <PageMeta
        title="GST Calculator for Indian Services & Consultants"
        description="Calculate GST-exclusive or GST-inclusive totals with exact base amount, CGST, SGST, and IGST splits."
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionEyebrow>Free Calculator · Indian Tax &amp; Invoicing</SectionEyebrow>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#24171C] sm:text-5xl">
                GST Calculator
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-[#6F6065] sm:text-base">
                Compute base fee, CGST + SGST split, and total payable for exclusive or inclusive GST quotes.
              </p>
            </div>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E8DFDB] bg-white px-4 py-2 text-xs font-bold text-[#24171C]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 rounded-[28px] border border-[#E8DFDB] bg-white p-6 shadow-xs lg:col-span-5 sm:p-8">
              <div>
                <p className="text-xs font-bold text-[#24171C]">Calculation mode</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {(['exclusive', 'inclusive'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMode(m)}
                      className={`rounded-xl border py-2.5 text-xs font-bold capitalize transition ${
                        mode === m
                          ? 'border-[#970D38] bg-[#970D38] text-white'
                          : 'border-[#E8DFDB] bg-[#FCF9F5] text-[#24171C]'
                      }`}
                    >
                      GST {m}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="gst-amount" className="block text-xs font-bold text-[#24171C]">
                  {mode === 'exclusive' ? 'Base service amount (₹)' : 'Total GST-inclusive amount (₹)'}
                </label>
                <input
                  id="gst-amount"
                  type="number"
                  min={0}
                  value={amount}
                  onChange={(e) => setAmount(Math.max(0, Number(e.target.value) || 0))}
                  className="mt-2 w-full rounded-xl border border-[#D9CBD0] bg-[#FCF9F5] px-3.5 py-2.5 text-sm font-semibold tabular-nums"
                />
              </div>

              <div>
                <label htmlFor="gst-rate" className="block text-xs font-bold text-[#24171C]">
                  GST slab (%)
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {[5, 12, 18, 28].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRate(r)}
                      className={`rounded-full px-4 py-1.5 text-xs font-bold tabular-nums ${
                        rate === r
                          ? 'bg-[#970D38] text-white'
                          : 'border border-[#E8DFDB] bg-[#FCF9F5] text-[#24171C]'
                      }`}
                    >
                      {r}%
                    </button>
                  ))}
                </div>
                <input
                  id="gst-rate"
                  type="number"
                  min={0}
                  max={100}
                  value={rate}
                  onChange={(e) => setRate(Math.min(100, Math.max(0, Number(e.target.value) || 0)))}
                  className="mt-3 w-full rounded-xl border border-[#D9CBD0] bg-[#FCF9F5] px-3.5 py-2 text-sm tabular-nums"
                />
              </div>
            </div>

            <div className="rounded-[28px] border border-[#E8DFDB] bg-white p-6 shadow-xs lg:col-span-7 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#E8DFDB] bg-[#FCF9F5] p-5">
                  <p className="text-xs font-semibold text-[#6F6065]">Base Amount</p>
                  <p data-testid="gst-base" className="mt-2 text-2xl font-extrabold text-[#24171C] tabular-nums">
                    {formatINR(baseAmount, true)}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E8DFDB] bg-[#F4DFE5]/50 p-5">
                  <p className="text-xs font-semibold text-[#970D38]">GST Amount ({rate}%)</p>
                  <p data-testid="gst-tax" className="mt-2 text-2xl font-extrabold text-[#970D38] tabular-nums">
                    {formatINR(gstAmount, true)}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#45091E] p-5 text-white">
                  <p className="text-xs font-semibold text-[#F4DFE5]/80">Total Amount</p>
                  <p data-testid="gst-total" className="mt-2 text-2xl font-extrabold text-white tabular-nums">
                    {formatINR(totalAmount, true)}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 text-xs tabular-nums">
                <div className="rounded-2xl border border-[#E8DFDB] bg-[#FCF9F5] p-4">
                  <p className="font-bold text-[#24171C]">Intra-state (CGST + SGST)</p>
                  <p className="mt-1 text-[#6F6065]">
                    CGST ({rate / 2}%): <strong>{formatINR(cgst, true)}</strong> · SGST ({rate / 2}%):{' '}
                    <strong>{formatINR(sgst, true)}</strong>
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E8DFDB] bg-[#FCF9F5] p-4">
                  <p className="font-bold text-[#24171C]">Inter-state (IGST)</p>
                  <p className="mt-1 text-[#6F6065]">
                    IGST ({rate}%): <strong>{formatINR(gstAmount, true)}</strong>
                  </p>
                </div>
              </div>

              <p className="mt-6 text-xs text-[#6F6065]">
                Illustrative calculation only — consult a Chartered Accountant for formal GST filing advice. Note: Meeticulous Pro (₹1,199/yr) and the ₹10 guest Platform Fee (₹8.47 + ₹1.53 GST) already include 18% GST.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export const EarningsCalculatorPage: React.FC = () => {
  const [sessionPrice, setSessionPrice] = useState(1500)
  const [sessionsPerMonth, setSessionsPerMonth] = useState(15)
  const [gatewayFee, setGatewayFee] = useState(2.4)
  const [proBilling, setProBilling] = useState<'annual' | 'monthly'>('annual')

  const result = calculatePlanEarnings(sessionPrice, sessionsPerMonth, gatewayFee, proBilling)

  const chartData = [
    { name: 'Starter Net / yr', amount: Math.round(result.starterNetAnnual), fill: '#6F6065' },
    { name: 'Pro Net / yr', amount: Math.round(result.proNetAnnual), fill: '#970D38' },
  ]

  const reset = () => {
    setSessionPrice(1500)
    setSessionsPerMonth(15)
    setGatewayFee(2.4)
    setProBilling('annual')
  }

  return (
    <main id="main-content">
      <PageMeta
        title="Earnings & Plan Break-Even Calculator"
        description="Estimate monthly and annual gross and net take-home earnings on Meeticulous Starter vs Pro plans."
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionEyebrow>Free Calculator · Take-Home Estimator</SectionEyebrow>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#24171C] sm:text-5xl">
                Earnings Calculator
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-[#6F6065] sm:text-base">
                Compare Starter (9% appointment commission) against Pro (0% appointment commission, ₹1,199/yr or ₹199/mo).
              </p>
            </div>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E8DFDB] bg-white px-4 py-2 text-xs font-bold text-[#24171C]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="space-y-5 rounded-[28px] border border-[#E8DFDB] bg-white p-6 shadow-xs lg:col-span-5 sm:p-8">
              <div>
                <label htmlFor="ec-price" className="block text-xs font-bold text-[#24171C]">
                  Session price (₹)
                </label>
                <input
                  id="ec-price"
                  type="number"
                  min={0}
                  value={sessionPrice}
                  onChange={(e) => setSessionPrice(Math.max(0, Number(e.target.value) || 0))}
                  className="mt-2 w-full rounded-xl border border-[#D9CBD0] bg-[#FCF9F5] px-3.5 py-2.5 text-sm font-semibold tabular-nums"
                />
              </div>

              <div>
                <label htmlFor="ec-count" className="block text-xs font-bold text-[#24171C]">
                  Paid sessions per month
                </label>
                <input
                  id="ec-count"
                  type="number"
                  min={0}
                  value={sessionsPerMonth}
                  onChange={(e) => setSessionsPerMonth(Math.max(0, Number(e.target.value) || 0))}
                  className="mt-2 w-full rounded-xl border border-[#D9CBD0] bg-[#FCF9F5] px-3.5 py-2.5 text-sm font-semibold tabular-nums"
                />
              </div>

              <div>
                <label htmlFor="ec-gw" className="block text-xs font-bold text-[#24171C]">
                  Estimated Razorpay gateway fee (%)
                </label>
                <input
                  id="ec-gw"
                  type="number"
                  step={0.1}
                  min={0}
                  max={10}
                  value={gatewayFee}
                  onChange={(e) => setGatewayFee(Math.min(10, Math.max(0, Number(e.target.value) || 0)))}
                  className="mt-2 w-full rounded-xl border border-[#D9CBD0] bg-[#FCF9F5] px-3.5 py-2.5 text-sm font-semibold tabular-nums"
                />
              </div>

              <div>
                <p className="text-xs font-bold text-[#24171C]">Pro billing preference</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {(['annual', 'monthly'] as const).map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setProBilling(b)}
                      className={`rounded-xl border py-2 text-xs font-bold capitalize ${
                        proBilling === b
                          ? 'border-[#970D38] bg-[#970D38] text-white'
                          : 'border-[#E8DFDB] bg-[#FCF9F5] text-[#24171C]'
                      }`}
                    >
                      {b === 'annual' ? 'Yearly (₹1,199)' : 'Monthly (₹199)'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6 rounded-[28px] border border-[#E8DFDB] bg-white p-6 shadow-xs lg:col-span-7 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E8DFDB] bg-[#FCF9F5] p-5">
                  <p className="text-xs font-semibold text-[#6F6065]">Monthly / Annual Gross</p>
                  <p className="mt-1 text-2xl font-extrabold text-[#24171C] tabular-nums">
                    {formatINR(result.monthlyGross)}/mo
                  </p>
                  <p className="text-xs text-[#6F6065] tabular-nums">
                    {formatINR(result.annualGross)}/yr before fees
                  </p>
                </div>

                <div className="rounded-2xl bg-[#45091E] p-5 text-white">
                  <p className="text-xs font-semibold text-[#F4DFE5]/80">
                    Pro Plan Estimated Net / Year
                  </p>
                  <p
                    data-testid="earnings-pro-annual"
                    className="mt-1 text-2xl font-extrabold text-white tabular-nums"
                  >
                    {formatINR(result.proNetAnnual)}
                  </p>
                  <p className="text-xs text-[#C6A46C] tabular-nums">
                    {result.annualProSavings >= 0
                      ? `Saves ${formatINR(result.annualProSavings)}/yr vs Starter`
                      : `Starter nets ${formatINR(Math.abs(result.annualProSavings))}/yr more at this volume`}
                  </p>
                </div>
              </div>

              <div className="h-48 w-full" aria-label="Starter vs Pro annual net earnings chart">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(v) => `₹${Math.round(Number(v) / 1000)}k`}
                    />
                    <Tooltip formatter={(val) => formatINR(Number(val ?? 0))} />
                    <Bar dataKey="amount" radius={[10, 10, 0, 0]}>
                      {chartData.map((d) => (
                        <Cell key={d.name} fill={d.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <p className="flex items-center gap-1.5 text-xs text-[#6F6065]">
                <IndianRupee className="h-3.5 w-3.5 text-[#970D38]" aria-hidden="true" />
                Assumptions: ~{gatewayFee}% Razorpay fee on appointments; statutory TDS/TCS (where applicable) depends on your threshold.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
