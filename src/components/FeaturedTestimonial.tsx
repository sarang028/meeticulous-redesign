import React from 'react'
import { ArrowRight, Quote, Sparkles } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { BASE_LIVE_URL } from '../data/navigation'
import type { FilterCategory, Testimonial } from '../types'
import { Avatar } from './Avatar'
import { BenefitTag } from './BenefitTag'
import { Button } from './Button'

export interface FeaturedTestimonialProps {
  testimonial: Testimonial
  onFilterByCategory?: (category: FilterCategory) => void
}

/**
 * Editorial spotlight card highlighting a multi-benefit customer story
 * to establish clear visual hierarchy above the main testimonial grid.
 */
export const FeaturedTestimonial: React.FC<FeaturedTestimonialProps> = ({
  testimonial,
  onFilterByCategory,
}) => {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section aria-label="Featured host story" className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-10 lg:px-8">
      <motion.figure
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="overflow-hidden rounded-2xl border-2 border-[#E8CED4] bg-white shadow-[0_10px_30px_rgba(122,10,40,0.07)]"
      >
        <div className="grid lg:grid-cols-12">
          {/* Left: Story Quote */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8 lg:p-9">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBE3E8] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#960D32]">
                  <Sparkles className="h-3.5 w-3.5 text-[#960D32]" aria-hidden="true" />
                  <span>Featured Host Story</span>
                </span>
                <Quote className="h-7 w-7 text-[#F9DFE5]" aria-hidden="true" />
              </div>

              <blockquote className="mt-5">
                <p className="font-display text-xl font-bold leading-[1.35] text-[#2B0A14] sm:text-2xl">
                  “{testimonial.quote}”
                </p>
              </blockquote>

              <div className="mt-5 flex flex-wrap gap-2">
                {testimonial.benefitTags.map((tag) => (
                  <BenefitTag key={tag.label} label={tag.label} tone={tag.tone} size="md" />
                ))}
              </div>
            </div>

            <figcaption className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#F3E1E5] pt-5">
              <div className="flex items-center gap-3.5">
                <Avatar
                  initials={testimonial.initials}
                  name={testimonial.name}
                  tone={testimonial.avatarTone}
                  size="lg"
                />
                <div>
                  <div className="text-[15px] font-bold text-[#2B0A14]">{testimonial.name}</div>
                  <div className="text-xs font-medium text-[#6B524F]">{testimonial.role}</div>
                </div>
              </div>

              {onFilterByCategory && (
                <button
                  type="button"
                  onClick={() => {
                    onFilterByCategory('Automation')
                    document
                      .getElementById('host-stories')
                      ?.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' })
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E8CED4] bg-[#FBF5F3] px-3.5 py-1.5 text-xs font-semibold text-[#960D32] transition-colors hover:border-[#960D32] hover:bg-[#FFF7F9] cursor-pointer focus-visible:outline focus-visible:outline-[2.5px] focus-visible:outline-[#E0506F] focus-visible:outline-offset-2"
                >
                  <span>More Automation stories</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </figcaption>
          </div>

          {/* Right: Contextual Pink Highlight Panel */}
          <div className="flex flex-col justify-between border-t border-[#F3E1E5] bg-[#FFE4EA]/70 p-6 sm:p-8 lg:col-span-4 lg:border-l lg:border-t-0">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#960D32]">
                Why hosts switch
              </p>
              <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#2B0A14]">
                Stop spending evenings on booking follow-ups.
              </h3>
              <p className="mt-2.5 text-[13px] leading-relaxed text-[#4A2E35]">
                Like {testimonial.name}, independent hosts combine self-serve booking links,
                automatic reminders, and upfront payments in a single workflow.
              </p>
            </div>

            <div className="mt-6">
              <Button
                href={`${BASE_LIVE_URL}/become-a-host`}
                variant="primary"
                size="md"
                fullWidth
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Start Free in Minutes
              </Button>
            </div>
          </div>
        </div>
      </motion.figure>
    </section>
  )
}
