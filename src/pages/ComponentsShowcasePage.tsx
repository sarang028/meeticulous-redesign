import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  CalendarCheck2,
  IndianRupee,
  Layers,
  Sparkles,
} from 'lucide-react'
import { Avatar } from '../components/Avatar'
import { BenefitTag } from '../components/BenefitTag'
import { Button } from '../components/Button'
import { CTASection } from '../components/CTASection'
import { FeaturedTestimonial } from '../components/FeaturedTestimonial'
import { FilterChip } from '../components/FilterChip'
import { TestimonialCard } from '../components/TestimonialCard'
import { TESTIMONIALS } from '../data/testimonials'
import type { FilterCategory } from '../types'

/**
 * `/components` route: Interactive UI kit & state documentation for all
 * reusable Meeticulous UI components.
 */
export const ComponentsShowcasePage: React.FC = () => {
  const navigate = useNavigate()
  const onNavigate = (path: string) => navigate(path)
  const [selectedChip, setSelectedChip] = useState<FilterCategory>('Bookings')
  const [demoClicks, setDemoClicks] = useState(0)

  const featuredSample = TESTIMONIALS[0]
  const standardCardSample = TESTIMONIALS[1]
  const quickWinSample = TESTIMONIALS[12]

  return (
    <main id="main-content" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      {/* Header */}
      <div className="rounded-3xl border border-[#E8CED4] bg-white p-6 shadow-[0_4px_16px_rgba(43,10,20,0.04)] sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBE3E8] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#960D32]">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Design System &amp; Components</span>
            </span>
            <h1 className="mt-3 font-display text-2xl font-extrabold text-[#960D32] sm:text-4xl">
              Meeticulous Reusable Components
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6B524F]">
              Interactive documentation of the 11 modular components powering the Wall of Love
              redesign, demonstrating default, hover, active, focus-visible, disabled, and
              responsive states.
            </p>
          </div>

          <Button
            href="/"
            variant="secondary"
            size="md"
            leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
            onClick={(e) => {
              e.preventDefault()
              onNavigate('/')
            }}
          >
            Back to Wall of Love
          </Button>
        </div>

        {/* Color Tokens Strip */}
        <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#F3E1E5] pt-6 sm:grid-cols-5">
          {[
            { name: 'Maroon Primary', hex: '#960D32', bg: 'bg-[#960D32]', text: 'text-white' },
            { name: 'Maroon Dark', hex: '#7A0A28', bg: 'bg-[#7A0A28]', text: 'text-white' },
            { name: 'Soft Blush', hex: '#F9DFE5', bg: 'bg-[#F9DFE5]', text: 'text-[#2B0A14]' },
            { name: 'Warm Canvas', hex: '#FBF5F3', bg: 'bg-[#FBF5F3]', text: 'text-[#2B0A14]' },
            { name: 'Deep Ink', hex: '#2B0A14', bg: 'bg-[#2B0A14]', text: 'text-white' },
          ].map((token) => (
            <div
              key={token.hex}
              className="overflow-hidden rounded-xl border border-[#E8CED4] bg-white"
            >
              <div className={`h-11 ${token.bg}`} />
              <div className="p-2.5">
                <div className="text-xs font-bold text-[#2B0A14]">{token.name}</div>
                <div className="text-[11px] font-medium text-[#6B524F]">{token.hex}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 1. Button */}
      <section className="mt-8 rounded-2xl border border-[#E8CED4] bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-[#960D32]">1. Button</h2>
          <span className="text-xs font-medium text-[#6B524F]">
            Tab to inspect focus ring · Click primary button ({demoClicks} clicks)
          </span>
        </div>

        <div className="mt-5 space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="primary"
              size="md"
              onClick={() => setDemoClicks((c) => c + 1)}
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              Primary Action
            </Button>
            <Button variant="secondary" size="md">
              Secondary Action
            </Button>
            <Button variant="ghost" size="md">
              Ghost Action
            </Button>
            <Button variant="primary" size="md" disabled>
              Disabled
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-[#F3E1E5] pt-4">
            <Button variant="primary" size="sm">
              Small (sm)
            </Button>
            <Button variant="primary" size="md">
              Medium (md)
            </Button>
            <Button variant="primary" size="lg">
              Large (lg)
            </Button>
            <div className="rounded-xl bg-[#7A0A28] p-2">
              <Button variant="inverse" size="sm">
                Inverse (on Maroon)
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Avatar & 3. BenefitTag */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-[#E8CED4] bg-white p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-[#960D32]">2. Avatar</h2>
          <p className="mt-1 text-xs text-[#6B524F]">
            Initials-only avatars across brand tones and sizes (`sm`, `md`, `lg`).
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Avatar initials="PK" name="Pranav Kadoo" tone="maroon" size="sm" />
            <Avatar initials="YB" name="Yukta Bawankar" tone="rose" size="md" />
            <Avatar initials="VD" name="Vinay Daware" tone="emerald" size="md" />
            <Avatar initials="AR" name="Arjun Ravi" tone="blush" size="lg" />
            <Avatar initials="MK" name="Muktanjali Koche" tone="marigold" size="lg" />
          </div>
        </section>

        <section className="rounded-2xl border border-[#E8CED4] bg-white p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-[#960D32]">3. BenefitTag</h2>
          <p className="mt-1 text-xs text-[#6B524F]">
            Scannable tags surfacing host benefits directly from quote text.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <BenefitTag label="Upfront Payments" tone="emerald" size="sm" />
            <BenefitTag label="Auto Reminders" tone="rose" size="sm" />
            <BenefitTag label="Self-Serve Slots" tone="maroon" size="sm" />
            <BenefitTag label="Clean & Fast" tone="neutral" size="sm" />
            <BenefitTag label="All-in-One Admin" tone="maroon" size="md" />
            <BenefitTag label="No Icon Variant" tone="neutral" size="sm" showIcon={false} />
          </div>
        </section>
      </div>

      {/* 4. FilterChip */}
      <section className="mt-8 rounded-2xl border border-[#E8CED4] bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-[#960D32]">4. FilterChip</h2>
          <span className="text-xs font-medium text-[#6B524F]">
            Active state: <strong className="text-[#960D32]">{selectedChip}</strong>
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <FilterChip
            label="Bookings"
            count={10}
            icon={<CalendarCheck2 className="h-3.5 w-3.5" />}
            active={selectedChip === 'Bookings'}
            onClick={() => setSelectedChip('Bookings')}
          />
          <FilterChip
            label="Payments"
            count={8}
            icon={<IndianRupee className="h-3.5 w-3.5" />}
            active={selectedChip === 'Payments'}
            onClick={() => setSelectedChip('Payments')}
          />
          <FilterChip
            label="Reminders"
            count={4}
            icon={<Bell className="h-3.5 w-3.5" />}
            active={selectedChip === 'Reminders'}
            onClick={() => setSelectedChip('Reminders')}
          />
          <FilterChip
            label="Automation"
            count={7}
            icon={<Sparkles className="h-3.5 w-3.5" />}
            active={selectedChip === 'Automation'}
            onClick={() => setSelectedChip('Automation')}
          />
          <FilterChip label="Disabled Chip" count={0} disabled />
        </div>
      </section>

      {/* 5. TestimonialCard */}
      <section className="mt-8">
        <div className="mb-4">
          <h2 className="font-display text-xl font-bold text-[#960D32]">5. TestimonialCard</h2>
          <p className="mt-1 text-xs text-[#6B524F]">
            Comparison between standard host story cards and compact quick-win cards.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <TestimonialCard testimonial={standardCardSample} />
          <TestimonialCard testimonial={quickWinSample} />
        </div>
      </section>

      {/* 6. FeaturedTestimonial */}
      <section className="mt-10">
        <div className="mb-2">
          <h2 className="font-display text-xl font-bold text-[#960D32]">
            6. FeaturedTestimonial
          </h2>
          <p className="text-xs text-[#6B524F]">
            Two-panel spotlight component rendered full-width with contextual pink highlight.
          </p>
        </div>
        <div className="-mx-4 sm:-mx-6 lg:-mx-8">
          <FeaturedTestimonial testimonial={featuredSample} />
        </div>
      </section>

      {/* 7. CTASection */}
      <section className="mt-10">
        <div className="mb-2">
          <h2 className="font-display text-xl font-bold text-[#960D32]">7. CTASection</h2>
          <p className="text-xs text-[#6B524F]">
            Plus Navbar (top), HeroSection, TestimonialGrid, and Footer (bottom) — all live across
            this application. Architecture in <code>src/routes.ts</code> is also ready for the
            upcoming <code>/gst-calculator</code> route.
          </p>
        </div>
        <div className="-mx-4 sm:-mx-6 lg:-mx-8">
          <CTASection />
        </div>
      </section>
    </main>
  )
}
