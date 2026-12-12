import React from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'inverse'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps {
  children: React.ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  href?: string
  target?: string
  rel?: string
  onClick?: (event: React.MouseEvent<HTMLElement>) => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  className?: string
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  ariaLabel?: string
  ariaPressed?: boolean
  fullWidth?: boolean
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#960D32] text-white border border-transparent shadow-[0_2px_8px_rgba(150,13,50,0.22)] hover:bg-[#7A0A28] hover:shadow-[0_4px_14px_rgba(122,10,40,0.28)] active:bg-[#5C0820] active:scale-[0.98]',
  secondary:
    'bg-white text-[#960D32] border-2 border-[#E8CED4] hover:border-[#960D32] hover:bg-[#FFF7F9] active:bg-[#FBE3E8] active:scale-[0.98]',
  ghost:
    'bg-transparent text-[#2B0A14] border border-transparent hover:bg-[#FBE3E8]/75 hover:text-[#960D32] active:bg-[#F9DFE5]',
  inverse:
    'bg-white text-[#7A0A28] border border-transparent shadow-sm hover:bg-[#FBE3E8] active:bg-[#F9DFE5] active:scale-[0.98]',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-xs gap-1.5 rounded-full',
  md: 'h-10 px-5 text-[13px] gap-2 rounded-full',
  lg: 'h-12 px-6 text-sm gap-2 rounded-full',
}

/**
 * Reusable Meeticulous action button or link-button with full state coverage.
 */
export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  target,
  rel,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  leftIcon,
  rightIcon,
  ariaLabel,
  ariaPressed,
  fullWidth = false,
}) => {
  const baseClasses = [
    'inline-flex items-center justify-center font-semibold tracking-tight whitespace-nowrap select-none',
    'transition-all duration-150 ease-out cursor-pointer',
    'focus-visible:outline focus-visible:outline-[2.5px] focus-visible:outline-[#E0506F] focus-visible:outline-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (href && !disabled) {
    return (
      <a
        href={href}
        target={target}
        rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
        onClick={onClick}
        aria-label={ariaLabel}
        className={baseClasses}
      >
        {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
        <span>{children}</span>
        {rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
      </a>
    )
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-pressed={ariaPressed}
      className={baseClasses}
    >
      {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
    </button>
  )
}
