import React from 'react'
import { CheckCircle2 } from 'lucide-react'
import type { BenefitTagTone } from '../types'

export interface BenefitTagProps {
  label: string
  tone?: BenefitTagTone
  showIcon?: boolean
  size?: 'sm' | 'md'
  className?: string
}

const TONE_CLASSES: Record<BenefitTagTone, string> = {
  maroon: 'bg-[#FBE3E8] text-[#7A0A28] border border-[#960D32]/15',
  rose: 'bg-[#FFF1F4] text-[#9E2140] border border-[#E0506F]/25',
  emerald: 'bg-[#E7F5EE] text-[#17613C] border border-[#1F7A4D]/20',
  neutral: 'bg-[#FBF5F3] text-[#4A2E35] border border-[#2B0A14]/12',
}

/**
 * Scannable pill tag surfacing the core benefit expressed in a host's testimonial.
 */
export const BenefitTag: React.FC<BenefitTagProps> = ({
  label,
  tone = 'neutral',
  showIcon = true,
  size = 'sm',
  className = '',
}) => {
  return (
    <span
      className={[
        'inline-flex items-center gap-1 rounded-full font-semibold leading-none tracking-tight',
        size === 'sm' ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs',
        TONE_CLASSES[tone],
        className,
      ].join(' ')}
    >
      {showIcon && (
        <CheckCircle2
          className={size === 'sm' ? 'h-3 w-3 shrink-0 opacity-85' : 'h-3.5 w-3.5 shrink-0 opacity-85'}
          aria-hidden="true"
        />
      )}
      <span>{label}</span>
    </span>
  )
}
