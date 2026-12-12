import React, { useState } from 'react'
import { CalendarCheck, CheckCircle2, FileDown, ShieldCheck, Sliders, Users, Video } from 'lucide-react'
import type { FeatureSlug } from '../../types'
import { SchedulingScene } from './SchedulingScene'
import { Payments3DScene } from './Payments3DScene'
import { AnalyticsScene } from './AnalyticsScene'
import { RemindersScene } from './RemindersScene'
import { HostBadgeArtwork } from '../badges/HostBadgeArtwork'

const THEME_PALETTES = [
  { name: 'Burgundy', hex: '#970D38', bg: '#F4DFE5' },
  { name: 'Deep Forest', hex: '#1F6A52', bg: '#E3F2EB' },
  { name: 'Royal Indigo', hex: '#2D3A8C', bg: '#E7EBFB' },
  { name: 'Warm Terracotta', hex: '#B44324', bg: '#FAEAE4' },
]

export const BookingPagesScene: React.FC = () => {
  const [themeIdx, setThemeIdx] = useState(0)
  const theme = THEME_PALETTES[themeIdx]

  return (
    <div className="rounded-[28px] border border-[#E8DFDB] bg-white p-6 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8DFDB] pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#6F6065]">
            Live Page Theme Switcher
          </p>
          <p className="text-sm font-bold text-[#24171C]">meeticulous.com/your-name</p>
        </div>
        <div className="flex items-center gap-2">
          {THEME_PALETTES.map((p, i) => (
            <button
              key={p.name}
              type="button"
              aria-label={`Switch preview colour to ${p.name}`}
              onClick={() => setThemeIdx(i)}
              className={`h-7 w-7 rounded-full border-2 transition ${
                themeIdx === i ? 'scale-110 border-[#24171C]' : 'border-white'
              }`}
              style={{ backgroundColor: p.hex }}
            />
          ))}
        </div>
      </div>

      <div className="mt-5 rounded-2xl p-5 transition-colors duration-300" style={{ backgroundColor: theme.bg }}>
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold text-white"
              style={{ backgroundColor: theme.hex }}
            >
              AK
            </div>
            <div>
              <p className="font-bold text-[#24171C]">Ananya Kulkarni · Architect</p>
              <p className="text-xs text-[#6F6065]">4 services · 2 guides · Pune &amp; Online</p>
            </div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              { name: '30-Min Layout Critique', price: '₹999' },
              { name: 'Site Feasibility Visit', price: '₹2,000' },
            ].map((s) => (
              <div
                key={s.name}
                className="flex items-center justify-between rounded-xl border border-[#E8DFDB] p-3"
              >
                <div>
                  <p className="text-xs font-bold text-[#24171C]">{s.name}</p>
                  <p className="text-[11px] text-[#6F6065]">{s.price} · UPI</p>
                </div>
                <span
                  className="rounded-full px-3 py-1 text-[11px] font-bold text-white"
                  style={{ backgroundColor: theme.hex }}
                >
                  Schedule
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export const GoogleCalendarSyncScene: React.FC = () => {
  const [blockConflict, setBlockConflict] = useState(true)
  return (
    <div className="rounded-[28px] border border-[#E8DFDB] bg-[#FCF9F5] p-6 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
        <div className="flex items-center gap-2 text-xs font-bold text-[#24171C]">
          <CalendarCheck className="h-4 w-4 text-[#27845C]" aria-hidden="true" />
          Two-Way Google Calendar Conflict Shield
        </div>
        <button
          type="button"
          onClick={() => setBlockConflict(!blockConflict)}
          className="rounded-full border border-[#E8DFDB] bg-white px-3 py-1 text-xs font-semibold text-[#970D38]"
        >
          {blockConflict ? 'Busy Event Synced' : 'Show Unsynced Clash'}
        </button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#E8DFDB] bg-white p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#6F6065]">
            Your Google Calendar
          </p>
          <div className="mt-3 space-y-2 text-xs">
            <div className="rounded-xl bg-[#EEF4FF] p-2.5 font-semibold text-[#1D4ED8]">
              10:00 – 11:00 AM · Personal Dentist (Private)
            </div>
            <div className="rounded-xl bg-[#EAF6F0] p-2.5 font-semibold text-[#27845C]">
              <Video className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
              02:30 PM · Meeticulous Booking + Meet Link
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-[#E8DFDB] bg-white p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#6F6065]">
            What Guests See
          </p>
          <div className="mt-3 space-y-2 text-xs">
            <div
              className={`rounded-xl border p-2.5 font-semibold ${
                blockConflict
                  ? 'border-[#E8DFDB] bg-[#FCF9F5] text-[#6F6065] line-through'
                  : 'border-[#970D38] bg-[#F4DFE5] text-[#970D38]'
              }`}
            >
              10:00 AM {blockConflict ? '— Hidden automatically' : '— Double-booking risk!'}
            </div>
            <div className="rounded-xl border border-[#27845C]/30 bg-[#EAF6F0]/60 p-2.5 font-semibold text-[#24171C]">
              11:30 AM · Open &amp; Bookable
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export const AvailabilityRulesScene: React.FC = () => {
  const [bufferMins, setBufferMins] = useState(15)
  return (
    <div className="rounded-[28px] border border-[#E8DFDB] bg-white p-6 shadow-md">
      <div className="flex items-center justify-between gap-2 pb-4">
        <span className="inline-flex items-center gap-2 text-sm font-bold text-[#24171C]">
          <Sliders className="h-4 w-4 text-[#970D38]" aria-hidden="true" />
          Interactive Buffer Time Simulator
        </span>
        <span className="rounded-full bg-[#F4DFE5] px-3 py-1 text-xs font-bold text-[#970D38] tabular-nums">
          {bufferMins} min buffer
        </span>
      </div>
      <label className="block text-xs font-semibold text-[#6F6065]">
        Adjust recovery buffer after each 45-minute appointment:
        <input
          type="range"
          min={0}
          max={30}
          step={5}
          value={bufferMins}
          onChange={(e) => setBufferMins(Number(e.target.value))}
          className="mt-2 w-full accent-[#970D38]"
        />
      </label>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs tabular-nums">
        <div className="rounded-xl bg-[#970D38] p-3 font-bold text-white">10:00 – 10:45 AM</div>
        <div className="rounded-xl border border-dashed border-[#C6A46C] bg-[#FCF9F5] p-3 font-semibold text-[#6F6065]">
          +{bufferMins}m Buffer
        </div>
        <div className="rounded-xl bg-[#27845C] p-3 font-bold text-white">
          Next: {bufferMins === 0 ? '10:45 AM' : bufferMins <= 15 ? `11:0${bufferMins === 15 ? '0' : bufferMins - 15}` : `11:${bufferMins - 15}`} AM
        </div>
      </div>
    </div>
  )
}

export const DigitalProductsScene: React.FC = () => (
  <div className="rounded-[28px] border border-[#E8DFDB] bg-[#FCF9F5] p-6 shadow-md">
    <div className="grid gap-4 sm:grid-cols-2">
      {[
        { title: 'System Design Notes Kit', price: 499, proKeep: 469, type: 'PDF + Diagrams' },
        { title: 'SEO Audit Checklist', price: 799, proKeep: 751, type: 'Notion + Sheet' },
      ].map((p) => (
        <div key={p.title} className="rounded-2xl border border-[#E8DFDB] bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[#F4DFE5] px-2.5 py-0.5 text-[10px] font-bold text-[#970D38]">
              {p.type}
            </span>
            <FileDown className="h-4 w-4 text-[#970D38]" aria-hidden="true" />
          </div>
          <h4 className="mt-3 text-sm font-bold text-[#24171C]">{p.title}</h4>
          <p className="mt-1 text-lg font-extrabold text-[#24171C] tabular-nums">₹{p.price}</p>
          <p className="mt-2 text-[11px] font-semibold text-[#27845C] tabular-nums">
            Keep ₹{p.proKeep} (94%) on Pro · ₹0 guest fee
          </p>
        </div>
      ))}
    </div>
  </div>
)

export const ClientCRMScene: React.FC = () => (
  <div className="rounded-[28px] border border-[#E8DFDB] bg-white p-6 shadow-md">
    <div className="mb-3 flex items-center justify-between">
      <span className="inline-flex items-center gap-2 text-xs font-bold text-[#24171C]">
        <Users className="h-4 w-4 text-[#970D38]" aria-hidden="true" />
        Self-Building Client Book (Sample Preview)
      </span>
      <span className="rounded-full bg-[#27845C]/12 px-2.5 py-0.5 text-[10px] font-bold text-[#27845C]">
        Day-3 &amp; Day-21 Auto
      </span>
    </div>
    <div className="space-y-2.5">
      {[
        { name: 'Sample Client A', sessions: '3 sessions', status: 'Day-21 Rebook Sent' },
        { name: 'Sample Client B', sessions: '1 session', status: 'Day-3 Review Nudge' },
      ].map((row) => (
        <div
          key={row.name}
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E8DFDB] bg-[#FCF9F5] px-4 py-3 text-xs"
        >
          <div>
            <p className="font-bold text-[#24171C]">{row.name}</p>
            <p className="text-[#6F6065]">{row.sessions} · Private notes saved</p>
          </div>
          <span className="rounded-full bg-white px-2.5 py-1 font-semibold text-[#970D38] shadow-xs">
            {row.status}
          </span>
        </div>
      ))}
    </div>
  </div>
)

export const ReviewsBadgesScene: React.FC = () => (
  <div className="rounded-[28px] border border-[#E8DFDB] bg-[#FCF9F5] p-6 shadow-md">
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E8DFDB] bg-white p-5">
      <div className="flex items-center gap-3">
        <HostBadgeArtwork slug="google-verified" size="md" />
        <HostBadgeArtwork slug="linkedin-verified" size="md" />
        <HostBadgeArtwork slug="reliable-host" size="md" />
      </div>
      <div className="flex items-center gap-2 text-xs font-bold text-[#27845C]">
        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
        Completion-Gated Reviews &amp; Verified Badges
      </div>
    </div>
    <div className="mt-4 rounded-2xl border border-[#E8DFDB] bg-white p-4">
      <p className="flex items-center gap-1.5 text-xs font-bold text-[#27845C]">
        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
        Verified Booking Review Rule
      </p>
      <p className="mt-1 text-xs text-[#6F6065]">
        Guests can submit reviews strictly after an appointment moves to Completed status—never before.
      </p>
    </div>
  </div>
)

export const FeatureVisualRouter: React.FC<{ slug: FeatureSlug }> = ({ slug }) => {
  switch (slug) {
    case 'online-scheduling':
      return <SchedulingScene />
    case 'payments':
      return <Payments3DScene />
    case 'analytics':
      return <AnalyticsScene />
    case 'notifications':
      return <RemindersScene />
    case 'booking-pages':
      return <BookingPagesScene />
    case 'google-calendar':
      return <GoogleCalendarSyncScene />
    case 'availability':
      return <AvailabilityRulesScene />
    case 'digital-products':
      return <DigitalProductsScene />
    case 'client-management':
      return <ClientCRMScene />
    case 'reviews':
      return <ReviewsBadgesScene />
  }
}
