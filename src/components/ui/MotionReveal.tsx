import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

interface MotionRevealProps {
  children: React.ReactNode
  delay?: number
  className?: string
  y?: number
}

export function MotionReveal({ children, delay = 0, className = '', y = 22 }: MotionRevealProps) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function SectionEyebrow({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-[#E8DFDB] bg-white/80 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#970D38] shadow-xs ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#970D38]" aria-hidden="true" />
      {children}
    </span>
  )
}
