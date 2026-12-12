import React, { useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { CTASection } from '../components/CTASection'
import { FeaturedTestimonial } from '../components/FeaturedTestimonial'
import { HeroSection } from '../components/HeroSection'
import { TestimonialGrid } from '../components/TestimonialGrid'
import { TESTIMONIALS } from '../data/testimonials'
import type { FilterCategory } from '../types'
import { PageMeta } from '../components/ui/PageMeta'

export const WallOfLovePage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All Stories')
  const [carouselPaused, setCarouselPaused] = useState(false)

  const featuredTestimonial =
    TESTIMONIALS.find((item) => item.isFeatured) ?? TESTIMONIALS[0]

  const stripQuotes = TESTIMONIALS.filter((t) => !t.isQuickWin).slice(0, 6)

  return (
    <main id="main-content">
      <PageMeta
        title="Wall of Love — Real Host Stories"
        description="16 verbatim stories from real Meeticulous hosts who save time, collect upfront payments, and reduce no-shows."
      />

      <HeroSection onSelectCategory={setActiveFilter} />

      {/* Pauseable Editorial Scrolling Highlight Strip */}
      <section aria-label="Host quotes highlight strip" className="mx-auto max-w-[1380px] px-4 pt-6 sm:px-6 lg:px-8">
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#970D38]">
            Verified Host Highlights (Verbatim Quotes)
          </p>
          <button
            type="button"
            onClick={() => setCarouselPaused(!carouselPaused)}
            aria-pressed={carouselPaused}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E8DFDB] bg-white px-3 py-1 text-xs font-semibold text-[#24171C]"
          >
            {carouselPaused ? (
              <>
                <Play className="h-3 w-3 text-[#27845C]" aria-hidden="true" />
                Resume highlights
              </>
            ) : (
              <>
                <Pause className="h-3 w-3 text-[#970D38]" aria-hidden="true" />
                Pause highlights
              </>
            )}
          </button>
        </div>

        <div
          className={`overflow-hidden rounded-2xl border border-[#E8DFDB] bg-white py-3 ${
            carouselPaused ? 'mt-marquee-paused' : 'mt-marquee-container'
          }`}
        >
          <div className="mt-marquee-track flex items-center gap-6 px-4">
            {[...stripQuotes, ...stripQuotes].map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="flex shrink-0 items-center gap-3 rounded-xl border border-[#E8DFDB] bg-[#FCF9F5] px-4 py-2 text-xs"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#970D38] text-[10px] font-bold text-white">
                  {item.initials}
                </span>
                <div>
                  <p className="font-bold text-[#24171C]">
                    {item.name} · <span className="font-medium text-[#6F6065]">{item.role}</span>
                  </p>
                  <p className="max-w-xs truncate text-[#6F6065]">“{item.quote}”</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeaturedTestimonial
        testimonial={featuredTestimonial}
        onFilterByCategory={setActiveFilter}
      />

      <TestimonialGrid
        testimonials={TESTIMONIALS}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        featuredId={featuredTestimonial.id}
      />

      <CTASection />
    </main>
  )
}
