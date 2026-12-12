import React from 'react'
import { ArrowRight, Bell, CalendarCheck2, Heart, IndianRupee, Sparkles } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { BASE_LIVE_URL } from '../data/navigation'
import type { FilterCategory } from '../types'
import { Button } from './Button'

export interface HeroSectionProps {
  onSelectCategory?: (category: FilterCategory) => void
}

const BENEFIT_PILLARS: {
  category: Exclude<FilterCategory, 'All Stories'>
  title: string
  subtitle: string
  icon: React.ReactNode
}[] = [
  {
    category: 'Bookings',
    title: 'Self-serve slots',
    subtitle: 'Clients pick times off your link',
    icon: <CalendarCheck2 className="h-4 w-4 text-[#960D32]" aria-hidden="true" />,
  },
  {
    category: 'Payments',
    title: 'Upfront payments',
    subtitle: '0% commission, sorted before calls',
    icon: <IndianRupee className="h-4 w-4 text-[#17613C]" aria-hidden="true" />,
  },
  {
    category: 'Reminders',
    title: 'Automatic texts',
    subtitle: 'Cut no-shows without chasing',
    icon: <Bell className="h-4 w-4 text-[#9E2140]" aria-hidden="true" />,
  },
  {
    category: 'Automation',
    title: 'All-in-one admin',
    subtitle: 'Scheduling runs in the background',
    icon: <Sparkles className="h-4 w-4 text-[#960D32]" aria-hidden="true" />,
  },
]

/**
 * Compact, high-clarity hero section fixing the excessive whitespace on the
 * original Wall of Love while immediately surfacing contextual actions and
 * interactive benefit shortcuts.
 */
export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectCategory }) => {
  const shouldReduceMotion = useReducedMotion()

  const handlePillarClick = (category: Exclude<FilterCategory, 'All Stories'>) => {
    onSelectCategory?.(category)
    const target = document.getElementById('host-stories')
    target?.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <section
      aria-labelledby="wall-of-love-heading"
      className="relative border-b border-[#F3E1E5] bg-gradient-to-b from-[#FFF7F9] via-[#FBF5F3] to-[#FBF5F3]"
    >
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-11 lg:px-8 lg:py-12">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Core Message & Contextual CTAs */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#960D32]/15 bg-[#FBE3E8] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#960D32]">
              <Heart className="h-3.5 w-3.5 fill-[#960D32] text-[#960D32]" aria-hidden="true" />
              <span>Wall of Love</span>
            </span>

            <h1
              id="wall-of-love-heading"
              className="mt-4 font-display text-[2rem] font-extrabold leading-[1.12] tracking-tight text-[#960D32] sm:text-[2.65rem] lg:text-[3.05rem]"
            >
              Real hosts. Real stories. More time for what matters.
            </h1>

            <p className="mt-3.5 max-w-xl text-[15px] leading-relaxed text-[#6B524F] sm:text-base">
              Real stories from real Meeticulous hosts who save time, get more bookings and grow
              their business — written with each host and published with their approval.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button
                href={`${BASE_LIVE_URL}/become-a-host`}
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Create Your Booking Page
              </Button>
              <Button
                href="#host-stories"
                variant="secondary"
                size="lg"
              >
                Browse 16 Host Stories
              </Button>
            </div>
          </motion.div>

          {/* Right: Compact Interactive Benefit Jump Grid (grounded in real host themes) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-[#E8CED4] bg-white p-4 shadow-[0_6px_22px_rgba(43,10,20,0.05)] sm:p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B524F]">
                Explore stories by host outcome
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {BENEFIT_PILLARS.map((pillar) => (
                  <button
                    key={pillar.category}
                    type="button"
                    onClick={() => handlePillarClick(pillar.category)}
                    className="group flex items-start gap-3 rounded-xl border border-[#F3E1E5] bg-[#FBF5F3]/70 p-3 text-left transition-all duration-150 hover:border-[#960D32]/40 hover:bg-[#FFF7F9] hover:shadow-sm active:scale-[0.99] cursor-pointer focus-visible:outline focus-visible:outline-[2.5px] focus-visible:outline-[#E0506F] focus-visible:outline-offset-2"
                  >
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white shadow-xs ring-1 ring-[#2B0A14]/8 transition-transform duration-150 group-hover:scale-105">
                      {pillar.icon}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[13px] font-bold text-[#2B0A14] group-hover:text-[#960D32]">
                        {pillar.title}
                      </span>
                      <span className="mt-0.5 block text-[11.5px] leading-snug text-[#6B524F]">
                        {pillar.subtitle}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
