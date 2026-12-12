import React from 'react'
import type { HostBadge } from '../../types'

interface BadgeVisualProps {
  slug: HostBadge['slug']
  size?: 'sm' | 'md' | 'lg'
  useOfficialAsset?: boolean
}

export const OfficialGoogleMark: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Google official multicolor mark">
    <path
      fill="#EA4335"
      d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
    />
    <path
      fill="#4285F4"
      d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
    />
    <path
      fill="#FBBC05"
      d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
    />
    <path
      fill="#34A853"
      d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
    />
  </svg>
)

export const OfficialLinkedInMark: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 48 48" className={className} role="img" aria-label="LinkedIn official brand mark">
    <rect width="48" height="48" rx="8" fill="#0A66C2" />
    <path
      fill="#FFFFFF"
      d="M14.2 19.3h5.4v17.4h-5.4V19.3zm2.7-8.7c1.7 0 3.1 1.4 3.1 3.1s-1.4 3.1-3.1 3.1a3.1 3.1 0 1 1 0-6.2zm6.4 8.7h5.2v2.4h.1c.7-1.4 2.5-2.8 5.1-2.8 5.5 0 6.5 3.6 6.5 8.3v9.5h-5.4v-8.4c0-2-.1-4.6-2.8-4.6-2.8 0-3.2 2.2-3.2 4.5v8.5h-5.5V19.3z"
    />
  </svg>
)

export const ReliableHostShieldMark: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Meeticulous Reliable Host shield emblem">
    <defs>
      <linearGradient id="reliableGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F5C451" />
        <stop offset="55%" stopColor="#E19A22" />
        <stop offset="100%" stopColor="#B86B0A" />
      </linearGradient>
    </defs>
    <path
      d="M24 3 41 9.5v13.8c0 10.4-7.1 18.7-17 21.7C14.1 42 7 33.7 7 23.3V9.5L24 3z"
      fill="url(#reliableGold)"
      stroke="#45091E"
      strokeWidth="2.4"
    />
    <path
      d="M24 7.5 36.8 12.4v10.6c0 7.9-5.2 14.3-12.8 16.9-7.6-2.6-12.8-9-12.8-16.9V12.4L24 7.5z"
      fill="#FBE28B"
      opacity="0.45"
    />
    <path
      d="m15.5 24.2 5.6 5.6 11.4-12.2"
      fill="none"
      stroke="#1A6E58"
      strokeWidth="4.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export const HostBadgeArtwork: React.FC<BadgeVisualProps> = ({
  slug,
  size = 'md',
  useOfficialAsset = true,
}) => {
  const sizeClass =
    size === 'sm' ? 'h-6 w-6' : size === 'lg' ? 'h-24 w-24' : 'h-12 w-12'

  if (!useOfficialAsset || size === 'sm') {
    if (slug === 'google-verified') return <OfficialGoogleMark className={sizeClass} />
    if (slug === 'linkedin-verified') return <OfficialLinkedInMark className={sizeClass} />
    return <ReliableHostShieldMark className={sizeClass} />
  }

  const srcMap: Record<HostBadge['slug'], string> = {
    'google-verified': '/badges/google-verified.png',
    'linkedin-verified': '/badges/linkedin-verified.png',
    'reliable-host': '/badges/reliable-host.png',
  }

  const labelMap: Record<HostBadge['slug'], string> = {
    'google-verified': 'Google Verified host badge',
    'linkedin-verified': 'LinkedIn Verified host badge',
    'reliable-host': 'Reliable Host badge',
  }

  return (
    <img
      src={srcMap[slug]}
      alt={labelMap[slug]}
      className={`${sizeClass} object-contain drop-shadow-md select-none`}
      loading="lazy"
    />
  )
}
