import React, { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Calendar, CheckCircle2, Clock, RefreshCw, Video } from 'lucide-react'

const CALENDAR_DAYS = [
  { day: 1, state: 'past' },
  { day: 2, state: 'past' },
  { day: 3, state: 'past' },
  { day: 4, state: 'off' },
  { day: 5, state: 'open' },
  { day: 6, state: 'open' },
  { day: 7, state: 'booked' },
  { day: 8, state: 'open' },
  { day: 9, state: 'open' },
  { day: 10, state: 'open' },
  { day: 11, state: 'off' },
  { day: 12, state: 'open' },
  { day: 13, state: 'open' },
  { day: 14, state: 'booked' },
  { day: 15, state: 'open' },
  { day: 16, state: 'open' },
  { day: 17, state: 'open' },
  { day: 18, state: 'off' },
  { day: 19, state: 'open' },
  { day: 20, state: 'open' },
  { day: 21, state: 'open' },
]

const SEQUENCE_DATES = [8, 12, 16, 19]
const SLOTS_BY_DATE: Record<number, string[]> = {
  8: ['09:30 AM', '11:00 AM', '03:30 PM', '05:00 PM'],
  12: ['10:00 AM', '12:30 PM', '04:00 PM', '06:00 PM'],
  16: ['10:30 AM', '01:00 PM', '03:00 PM', '05:30 PM'],
  19: ['09:00 AM', '11:30 AM', '02:00 PM', '04:30 PM'],
}

export const SchedulingScene: React.FC = () => {
  const prefersReduced = useReducedMotion()
  const [seqIndex, setSeqIndex] = useState(0)
  const [selectedDay, setSelectedDay] = useState(12)
  const [selectedSlot, setSelectedSlot] = useState('12:30 PM')
  const [confirmed, setConfirmed] = useState(true)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (prefersReduced || paused) return
    const interval = window.setInterval(() => {
      setSeqIndex((prev) => {
        const next = (prev + 1) % SEQUENCE_DATES.length
        const d = SEQUENCE_DATES[next]
        setSelectedDay(d)
        const slots = SLOTS_BY_DATE[d] || ['10:00 AM', '11:30 AM']
        setSelectedSlot(slots[next % slots.length])
        setConfirmed(false)
        window.setTimeout(() => setConfirmed(true), 450)
        return next
      })
    }, 3600)
    return () => clearInterval(interval)
  }, [prefersReduced, paused])

  const slots = SLOTS_BY_DATE[selectedDay] || ['10:00 AM', '11:30 AM', '02:30 PM', '04:30 PM']

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden rounded-[28px] border border-[#E8DFDB] bg-gradient-to-br from-[#FCF9F5] via-[#F6EFE7] to-[#F4DFE5]/65 p-5 shadow-md sm:p-7"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-[#970D38]">
          <Calendar className="h-4 w-4" aria-hidden="true" />
          December 2026 · IST
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#27845C] shadow-xs">
          <RefreshCw className="h-3 w-3" aria-hidden="true" />
          2-Way Calendar Sync Active
        </span>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* Monthly Grid */}
        <div className="rounded-2xl border border-[#E8DFDB] bg-white p-4 shadow-sm lg:col-span-7">
          <div className="mb-2 grid grid-cols-7 text-center text-[10px] font-bold uppercase tracking-wider text-[#6F6065]">
            {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((wd) => (
              <span key={wd}>{wd}</span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1.5 text-center text-xs tabular-nums">
            {CALENDAR_DAYS.map(({ day, state }) => {
              const isSelected = selectedDay === day
              const disabled = state === 'past' || state === 'off'
              return (
                <button
                  key={day}
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    setPaused(true)
                    setSelectedDay(day)
                    setSelectedSlot((SLOTS_BY_DATE[day] || ['10:00 AM'])[0])
                    setConfirmed(true)
                  }}
                  className={`rounded-xl py-2 font-semibold transition-all ${
                    isSelected
                      ? 'bg-[#970D38] text-white shadow-sm scale-105'
                      : state === 'booked'
                        ? 'bg-[#F4DFE5]/60 text-[#970D38]'
                        : disabled
                          ? 'text-[#6F6065]/35 cursor-not-allowed'
                          : 'bg-[#FCF9F5] text-[#24171C] hover:bg-[#F4DFE5]'
                  }`}
                >
                  {day}
                </button>
              )
            })}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-[#E8DFDB] pt-2.5 text-[11px] text-[#6F6065]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#970D38]" /> Selected
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#F4DFE5]" /> Busy / Held
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm border border-[#E8DFDB] bg-[#FCF9F5]" /> Open
            </span>
          </div>
        </div>

        {/* Time Slot Picker & Confirmation */}
        <div className="flex flex-col justify-between gap-3 lg:col-span-5">
          <div className="rounded-2xl border border-[#E8DFDB] bg-white p-4 shadow-sm">
            <p className="flex items-center gap-1.5 text-xs font-bold text-[#24171C]">
              <Clock className="h-3.5 w-3.5 text-[#970D38]" aria-hidden="true" />
              Dec {selectedDay} · 45 min slots
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {slots.map((slot) => {
                const active = selectedSlot === slot
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => {
                      setPaused(true)
                      setSelectedSlot(slot)
                      setConfirmed(true)
                    }}
                    className={`rounded-xl border px-2.5 py-2 text-xs font-semibold tabular-nums transition-all ${
                      active
                        ? 'border-[#970D38] bg-[#970D38] text-white'
                        : 'border-[#E8DFDB] bg-[#FCF9F5] text-[#24171C] hover:border-[#970D38]/40'
                    }`}
                  >
                    {slot}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Sliding Booking Card */}
          <motion.div
            key={`${selectedDay}-${selectedSlot}-${seqIndex}`}
            initial={prefersReduced ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35 }}
            className="rounded-2xl border border-[#27845C]/30 bg-white p-4 shadow-md"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#27845C]">
                {confirmed ? 'Slot Confirmed' : 'Syncing Calendar…'}
              </span>
              <CheckCircle2 className="h-4 w-4 text-[#27845C]" aria-hidden="true" />
            </div>
            <p className="mt-1 text-sm font-bold text-[#24171C]">
              Architecture Consult · Dec {selectedDay}
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#6F6065] tabular-nums">
              <Video className="h-3.5 w-3.5 text-[#970D38]" aria-hidden="true" />
              {selectedSlot} IST · Google Meet attached
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
