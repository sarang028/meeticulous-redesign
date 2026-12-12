import React from 'react'
import {
  ArrowRight,
  Bell,
  CalendarCheck2,
  IndianRupee,
  LayoutGrid,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import { AnimatePresence } from 'framer-motion'
import { BASE_LIVE_URL } from '../data/navigation'
import { FILTER_CATEGORIES } from '../data/testimonials'
import type { FilterCategory, Testimonial } from '../types'
import { Button } from './Button'
import { FilterChip } from './FilterChip'
import { TestimonialCard } from './TestimonialCard'

export interface TestimonialGridProps {
  testimonials: Testimonial[]
  activeFilter: FilterCategory
  onFilterChange: (category: FilterCategory) => void
  featuredId?: string
}

const FILTER_ICONS: Record<FilterCategory, React.ReactNode> = {
  'All Stories': <LayoutGrid className="h-3.5 w-3.5" />,
  Bookings: <CalendarCheck2 className="h-3.5 w-3.5" />,
  Payments: <IndianRupee className="h-3.5 w-3.5" />,
  Reminders: <Bell className="h-3.5 w-3.5" />,
  Automation: <Sparkles className="h-3.5 w-3.5" />,
}

const CONTEXTUAL_PROMPTS: Record<
  Exclude<FilterCategory, 'All Stories'>,
  { heading: string; copy: string; cta: string; href: string }
> = {
  Bookings: {
    heading: 'Want clients to book slots without WhatsApp back-and-forth?',
    copy: 'Share one clean Meeticulous link and let clients pick available times themselves.',
    cta: 'Explore Booking Pages',
    href: `${BASE_LIVE_URL}/features/booking-pages`,
  },
  Payments: {
    heading: 'Keep 100% of your session fee with 0% commission.',
    copy: 'Collect upfront payments when clients book so invoices are settled before the call.',
    cta: 'See Payment Features',
    href: `${BASE_LIVE_URL}/features/payments`,
  },
  Reminders: {
    heading: 'Reduce no-shows with automatic reminders.',
    copy: 'Meeticulous sends timely reminders automatically so you never chase clients manually.',
    cta: 'Explore Notifications',
    href: `${BASE_LIVE_URL}/features/notifications`,
  },
  Automation: {
    heading: 'Put scheduling, payments, and reminders on autopilot.',
    copy: 'Set up your booking flow once and reclaim hours of admin work every week.',
    cta: 'Start Free Today',
    href: `${BASE_LIVE_URL}/become-a-host`,
  },
}

/**
 * Filterable testimonial grid with accessible category chips, live count announcements,
 * and contextual calls to action tailored to the selected benefit.
 */
export const TestimonialGrid: React.FC<TestimonialGridProps> = ({
  testimonials,
  activeFilter,
  onFilterChange,
  featuredId,
}) => {
  const getCountForCategory = (category: FilterCategory) => {
    if (category === 'All Stories') return testimonials.length
    return testimonials.filter((t) => t.categories.includes(category)).length
  }

  const visibleTestimonials =
    activeFilter === 'All Stories'
      ? testimonials.filter((t) => t.id !== featuredId)
      : testimonials.filter((t) => t.categories.includes(activeFilter))

  const contextualPrompt =
    activeFilter === 'All Stories' ? null : CONTEXTUAL_PROMPTS[activeFilter]

  return (
    <section
      id="host-stories"
      aria-labelledby="host-stories-heading"
      className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
    >
      {/* Section Header + Live Count */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="host-stories-heading"
            className="font-display text-2xl font-bold tracking-tight text-[#960D32] sm:text-3xl"
          >
            Host stories
          </h2>
          <p className="mt-1 text-xs font-medium text-[#6B524F] sm:text-[13px]">
            Written with each host and published with their approval.
          </p>
        </div>

        <p
          aria-live="polite"
          className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#E8CED4] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#2B0A14]"
        >
          <span className="h-2 w-2 rounded-full bg-[#960D32]" aria-hidden="true" />
          <span>
            {activeFilter === 'All Stories'
              ? `Showing ${visibleTestimonials.length} grid stories + 1 featured (${testimonials.length} total)`
              : `Showing ${visibleTestimonials.length} ${activeFilter.toLowerCase()} ${
                  visibleTestimonials.length === 1 ? 'story' : 'stories'
                }`}
          </span>
        </p>
      </div>

      {/* Filter Bar */}
      <div
        role="group"
        aria-label="Filter host stories by benefit"
        className="mt-6 flex flex-wrap items-center gap-2.5"
      >
        {FILTER_CATEGORIES.map((category) => (
          <FilterChip
            key={category}
            label={category}
            count={getCountForCategory(category)}
            icon={FILTER_ICONS[category]}
            active={activeFilter === category}
            onClick={() => onFilterChange(category)}
          />
        ))}

        {activeFilter !== 'All Stories' && (
          <button
            type="button"
            onClick={() => onFilterChange('All Stories')}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-[#6B524F] transition-colors hover:bg-[#FBE3E8]/60 hover:text-[#960D32] cursor-pointer focus-visible:outline focus-visible:outline-[2.5px] focus-visible:outline-[#E0506F] focus-visible:outline-offset-2"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Responsive Card Grid */}
      <div className="mt-7 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visibleTestimonials.map((item, idx) => (
            <TestimonialCard key={item.id} testimonial={item} index={idx} />
          ))}
        </AnimatePresence>
      </div>

      {/* Contextual CTA Banner for Filtered Benefit */}
      {contextualPrompt && (
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E8CED4] bg-[#FFF7F9] p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#960D32]">
              {activeFilter} on Meeticulous
            </p>
            <h3 className="mt-1 font-display text-lg font-bold text-[#2B0A14]">
              {contextualPrompt.heading}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#6B524F] sm:text-[13px]">
              {contextualPrompt.copy}
            </p>
          </div>
          <Button
            href={contextualPrompt.href}
            variant="primary"
            size="md"
            rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            className="shrink-0"
          >
            {contextualPrompt.cta}
          </Button>
        </div>
      )}
    </section>
  )
}
