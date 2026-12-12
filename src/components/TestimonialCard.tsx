import React from 'react'
import { Quote } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import type { Testimonial } from '../types'
import { Avatar } from './Avatar'
import { BenefitTag } from './BenefitTag'

export interface TestimonialCardProps {
  testimonial: Testimonial
  index?: number
  className?: string
}

/**
 * Reusable testimonial card with scannable benefit tags, verbatim host quote,
 * initials avatar, and subtle hover/entrance elevation.
 * Uses forwardRef so Framer Motion AnimatePresence (popLayout) attaches refs cleanly.
 */
export const TestimonialCard = React.forwardRef<HTMLElement, TestimonialCardProps>(
  ({ testimonial, index = 0, className = '' }, ref) => {
    const shouldReduceMotion = useReducedMotion()

    return (
      <motion.figure
        ref={ref}
        layout={!shouldReduceMotion}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
        transition={{
          duration: 0.25,
          delay: shouldReduceMotion ? 0 : Math.min(index * 0.03, 0.24),
          ease: 'easeOut',
        }}
        className={[
          'group flex h-full flex-col justify-between rounded-2xl border border-[#E8CED4] bg-white p-5 sm:p-6',
          'shadow-[0_2px_10px_rgba(43,10,20,0.04)] transition-all duration-200 ease-out',
          'hover:-translate-y-0.5 hover:border-[#960D32]/35 hover:shadow-[0_12px_28px_rgba(122,10,40,0.10)]',
          className,
        ].join(' ')}
      >
        <div>
          {/* Top Row: Scannable Benefit Tags + Quote Icon */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {testimonial.benefitTags.map((tag) => (
                <BenefitTag key={tag.label} label={tag.label} tone={tag.tone} size="sm" />
              ))}
            </div>
            <Quote
              className="h-4 w-4 shrink-0 text-[#E8CED4] transition-colors duration-200 group-hover:text-[#FF9FB0]"
              aria-hidden="true"
            />
          </div>

          {/* Verbatim Customer Quote */}
          <blockquote className="mt-4">
            <p
              className={
                testimonial.isQuickWin
                  ? 'font-display text-lg font-bold leading-snug text-[#960D32]'
                  : 'text-[14px] leading-[1.65] text-[#2B0A14]'
              }
            >
              “{testimonial.quote}”
            </p>
          </blockquote>
        </div>

        {/* Host Identity */}
        <figcaption className="mt-5 flex items-center gap-3 border-t border-[#F3E1E5] pt-4">
          <Avatar
            initials={testimonial.initials}
            name={testimonial.name}
            tone={testimonial.avatarTone}
            size="md"
          />
          <div className="min-w-0">
            <div className="truncate text-[13.5px] font-bold text-[#2B0A14]">
              {testimonial.name}
            </div>
            <div className="truncate text-[11.5px] font-medium text-[#6B524F]">
              {testimonial.role}
            </div>
          </div>
        </figcaption>
      </motion.figure>
    )
  },
)

TestimonialCard.displayName = 'TestimonialCard'
