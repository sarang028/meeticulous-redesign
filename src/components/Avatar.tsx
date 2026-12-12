import React from 'react'
import type { AvatarTone } from '../types'

export type AvatarSize = 'sm' | 'md' | 'lg'

export interface AvatarProps {
  initials: string
  name: string
  tone?: AvatarTone
  size?: AvatarSize
  className?: string
}

const TONE_CLASSES: Record<AvatarTone, string> = {
  maroon: 'bg-[#FBE3E8] text-[#960D32] ring-1 ring-[#960D32]/15',
  rose: 'bg-[#FCE4EA] text-[#9E2140] ring-1 ring-[#C43A59]/20',
  emerald: 'bg-[#E5F4EC] text-[#17613C] ring-1 ring-[#1F7A4D]/20',
  blush: 'bg-[#F9DFE5] text-[#7A0A28] ring-1 ring-[#960D32]/15',
  marigold: 'bg-[#FEF3D6] text-[#7A5200] ring-1 ring-[#D99B26]/25',
}

const SIZE_CLASSES: Record<AvatarSize, string> = {
  sm: 'h-8 w-8 text-[11px]',
  md: 'h-10 w-10 text-xs',
  lg: 'h-12 w-12 text-sm',
}

/**
 * Initials-based host avatar preserving the authentic Meeticulous aesthetic
 * without inventing stock profile photos.
 */
export const Avatar: React.FC<AvatarProps> = ({
  initials,
  name,
  tone = 'maroon',
  size = 'md',
  className = '',
}) => {
  return (
    <span
      role="img"
      aria-label={`${name} avatar`}
      className={[
        'inline-flex shrink-0 items-center justify-center rounded-full font-bold uppercase tracking-tight select-none',
        TONE_CLASSES[tone],
        SIZE_CLASSES[size],
        className,
      ].join(' ')}
    >
      {initials.slice(0, 2)}
    </span>
  )
}
