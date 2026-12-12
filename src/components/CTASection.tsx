import React from 'react'
import { ArrowRight, Calendar, Heart, MessageSquareHeart } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { BASE_LIVE_URL } from '../data/navigation'
import { Button } from './Button'

export interface CTASectionProps {
  title?: string
  description?: string
  className?: string
}

/**
 * Brand-consistent conversion section in soft blush pink (#FFE4EA / #F9DFE5)
 * with the signature centered floating Meeticulous heart badge.
 */
export const CTASection: React.FC<CTASectionProps> = ({
  title = 'Your success is our favorite story.',
  description = 'Join amazing hosts growing their business with Meeticulous.',
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="cta-section-heading"
      className={['mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pb-20 lg:px-8', className].join(' ')}
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="relative rounded-3xl border-2 border-[#E8CED4] bg-[#FFE4EA] px-6 pb-10 pt-12 text-center shadow-[0_10px_28px_rgba(122,10,40,0.08)] sm:px-10 sm:pb-12 sm:pt-14"
      >
        <div
          className="absolute -top-5 left-1/2 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#FFE4EA] bg-white shadow-sm"
          aria-hidden="true"
        >
          <Heart className="h-5 w-5 fill-[#960D32] text-[#960D32]" />
        </div>

        <h2
          id="cta-section-heading"
          className="font-display text-2xl font-extrabold tracking-tight text-[#960D32] sm:text-3xl"
        >
          {title}
        </h2>

        <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-[#4A2E35] sm:text-[15px]">
          {description}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Button
            href={`${BASE_LIVE_URL}/become-a-host`}
            variant="primary"
            size="md"
            rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
          >
            Start Free
          </Button>
          <Button
            href={`${BASE_LIVE_URL}/team/book-a-demo-for-meeticulous`}
            variant="secondary"
            size="md"
            leftIcon={<Calendar className="h-4 w-4" aria-hidden="true" />}
          >
            Book a Demo
          </Button>
          <Button
            href={`${BASE_LIVE_URL}/submit-review`}
            variant="secondary"
            size="md"
            leftIcon={<MessageSquareHeart className="h-4 w-4" aria-hidden="true" />}
          >
            Leave a review
          </Button>
        </div>
      </motion.div>
    </section>
  )
}
