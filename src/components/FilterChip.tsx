import React from 'react'

export interface FilterChipProps {
  label: string
  count?: number
  active?: boolean
  disabled?: boolean
  icon?: React.ReactNode
  onClick?: () => void
  className?: string
}

/**
 * Keyboard-accessible filter pill for benefit-based testimonial filtering.
 */
export const FilterChip: React.FC<FilterChipProps> = ({
  label,
  count,
  active = false,
  disabled = false,
  icon,
  onClick,
  className = '',
}) => {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-pressed={active}
      className={[
        'inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold leading-none',
        'transition-all duration-150 ease-out cursor-pointer select-none',
        'focus-visible:outline focus-visible:outline-[2.5px] focus-visible:outline-[#E0506F] focus-visible:outline-offset-2',
        'disabled:opacity-45 disabled:cursor-not-allowed',
        active
          ? 'bg-[#960D32] text-white border border-[#960D32] shadow-[0_4px_12px_rgba(150,13,50,0.22)] hover:bg-[#7A0A28] active:scale-[0.98]'
          : 'bg-white text-[#2B0A14] border border-[#E8CED4] hover:border-[#960D32]/60 hover:bg-[#FFF7F9] hover:text-[#960D32] active:bg-[#FBE3E8] active:scale-[0.98]',
        className,
      ].join(' ')}
    >
      {icon && <span className="inline-flex shrink-0" aria-hidden="true">{icon}</span>}
      <span>{label}</span>
      {typeof count === 'number' && (
        <span
          className={[
            'inline-flex min-w-[1.35rem] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-bold',
            active ? 'bg-white/20 text-white' : 'bg-[#FBF5F3] text-[#6B524F]',
          ].join(' ')}
        >
          {count}
        </span>
      )}
    </button>
  )
}
