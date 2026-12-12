import React, { useEffect, useRef, useState } from 'react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { BarChart3, CalendarCheck, TrendingUp } from 'lucide-react'
import { formatINR } from '../../utils/format'

type RangeKey = '30d' | '90d' | '6m'

const SAMPLE_SERIES: Record<
  RangeKey,
  {
    label: string
    revenue: number
    bookings: number
    completed: number
    upcoming: number
    conversion: number
    growth: string
    points: { period: string; revenue: number; bookings: number }[]
  }
> = {
  '30d': {
    label: 'Last 30 Days',
    revenue: 34800,
    bookings: 29,
    completed: 23,
    upcoming: 6,
    conversion: 42,
    growth: '+18%',
    points: [
      { period: 'Wk 1', revenue: 6400, bookings: 5 },
      { period: 'Wk 2', revenue: 8900, bookings: 7 },
      { period: 'Wk 3', revenue: 9100, bookings: 8 },
      { period: 'Wk 4', revenue: 10400, bookings: 9 },
    ],
  },
  '90d': {
    label: 'Last 90 Days',
    revenue: 98400,
    bookings: 84,
    completed: 76,
    upcoming: 8,
    conversion: 45,
    growth: '+24%',
    points: [
      { period: 'Oct', revenue: 28200, bookings: 24 },
      { period: 'Nov', revenue: 33400, bookings: 29 },
      { period: 'Dec', revenue: 36800, bookings: 31 },
    ],
  },
  '6m': {
    label: '6 Months',
    revenue: 184200,
    bookings: 158,
    completed: 149,
    upcoming: 9,
    conversion: 47,
    growth: '+31%',
    points: [
      { period: 'Jul', revenue: 21500, bookings: 19 },
      { period: 'Aug', revenue: 26400, bookings: 22 },
      { period: 'Sep', revenue: 29800, bookings: 25 },
      { period: 'Oct', revenue: 31500, bookings: 28 },
      { period: 'Nov', revenue: 36200, bookings: 31 },
      { period: 'Dec', revenue: 38800, bookings: 33 },
    ],
  },
}

export const AnalyticsScene: React.FC = () => {
  const [range, setRange] = useState<RangeKey>('6m')
  const [chartType, setChartType] = useState<'area' | 'bar'>('area')
  const [countRatio, setCountRatio] = useState(1)
  const containerRef = useRef<HTMLDivElement>(null)
  const animatedOnce = useRef(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setCountRatio(1)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animatedOnce.current) {
          animatedOnce.current = true
          const start = performance.now()
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / 700)
            setCountRatio(1 - Math.pow(1 - p, 3))
            if (p < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const current = SAMPLE_SERIES[range]

  return (
    <div
      ref={containerRef}
      className="rounded-[28px] border border-[#E8DFDB] bg-white p-5 shadow-md sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8DFDB] pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4DFE5] px-3 py-0.5 text-[11px] font-bold text-[#970D38]">
            <BarChart3 className="h-3 w-3" aria-hidden="true" />
            Illustrative Sample Analytics Data
          </span>
          <h3 className="mt-1.5 text-lg font-bold text-[#24171C]">
            Booking &amp; Revenue Overview ({current.label})
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-full border border-[#E8DFDB] bg-[#FCF9F5] p-0.5">
            {(['30d', '90d', '6m'] as RangeKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setRange(key)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  range === key ? 'bg-[#970D38] text-white' : 'text-[#6F6065] hover:text-[#24171C]'
                }`}
              >
                {key.toUpperCase()}
              </button>
            ))}
          </div>
          <div className="inline-flex rounded-full border border-[#E8DFDB] bg-[#FCF9F5] p-0.5">
            {(['area', 'bar'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setChartType(t)}
                className={`rounded-full px-3 py-1 text-xs font-semibold capitalize transition ${
                  chartType === t ? 'bg-[#24171C] text-white' : 'text-[#6F6065]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* KPI Row */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
        <div className="min-w-0 rounded-2xl border border-[#E8DFDB] bg-[#FCF9F5] p-3.5">
          <p className="text-[11px] font-semibold text-[#6F6065]">Sample Revenue</p>
          <p className="mt-1 truncate text-base font-extrabold text-[#970D38] tabular-nums xl:text-lg">
            {formatINR(Math.round(current.revenue * countRatio))}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E8DFDB] bg-[#FCF9F5] p-3.5">
          <p className="text-[11px] font-semibold text-[#6F6065]">Total Bookings</p>
          <p className="mt-1 text-lg font-extrabold text-[#24171C] tabular-nums">
            {Math.round(current.bookings * countRatio)}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E8DFDB] bg-[#FCF9F5] p-3.5">
          <p className="text-[11px] font-semibold text-[#6F6065]">Completed</p>
          <p className="mt-1 text-lg font-extrabold text-[#27845C] tabular-nums">
            {Math.round(current.completed * countRatio)}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E8DFDB] bg-[#FCF9F5] p-3.5">
          <p className="text-[11px] font-semibold text-[#6F6065]">Upcoming</p>
          <p className="mt-1 text-lg font-extrabold text-[#24171C] tabular-nums">
            {Math.round(current.upcoming * countRatio)}
          </p>
        </div>
        <div className="col-span-2 rounded-2xl border border-[#E8DFDB] bg-[#FCF9F5] p-3.5 sm:col-span-1">
          <p className="text-[11px] font-semibold text-[#6F6065]">Conversion / Trend</p>
          <p className="mt-1 flex items-center gap-1.5 text-lg font-extrabold text-[#27845C] tabular-nums">
            {current.conversion}%
            <span className="text-xs font-bold">({current.growth})</span>
          </p>
        </div>
      </div>

      {/* Recharts Interactive Graph */}
      <div className="mt-5 h-56 w-full" aria-label="Sample monthly booking revenue chart">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'area' ? (
            <AreaChart data={current.points} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="mtBurgundyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#970D38" stopOpacity={0.32} />
                  <stop offset="95%" stopColor="#970D38" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <XAxis dataKey="period" stroke="#6F6065" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis
                stroke="#6F6065"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `₹${Math.round(Number(v) / 1000)}k`}
              />
              <Tooltip
                formatter={(value) => [formatINR(Number(value ?? 0)), 'Sample Revenue']}
                contentStyle={{
                  borderRadius: '14px',
                  border: '1px solid #E8DFDB',
                  backgroundColor: '#FFFFFF',
                  fontSize: '12px',
                }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#970D38"
                strokeWidth={2.5}
                fill="url(#mtBurgundyGrad)"
              />
            </AreaChart>
          ) : (
            <BarChart data={current.points} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
              <XAxis dataKey="period" stroke="#6F6065" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#6F6065" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip
                formatter={(value) => [formatINR(Number(value ?? 0)), 'Sample Revenue']}
                contentStyle={{
                  borderRadius: '14px',
                  border: '1px solid #E8DFDB',
                  backgroundColor: '#FFFFFF',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="revenue" fill="#970D38" radius={[8, 8, 0, 0]} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      <p className="mt-3 flex items-center gap-2 text-xs text-[#6F6065]">
        <TrendingUp className="h-3.5 w-3.5 text-[#970D38]" aria-hidden="true" />
        <span>
          <CalendarCheck className="mr-1 inline h-3.5 w-3.5 text-[#27845C]" aria-hidden="true" />
          Demonstration figures only — illustrates Creator Intelligence metrics shown inside a host’s dashboard.
        </span>
      </p>
    </div>
  )
}
