import type { BrandId } from '../data/catalog'

export function PlanetLogo({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="planet-bg" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
        <linearGradient id="planet-ring" x1="4" y1="22" x2="32" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="50%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#60A5FA" />
        </linearGradient>
      </defs>
      <rect width="36" height="36" rx="10" fill="url(#planet-bg)" />
      <circle cx="18" cy="18" r="7.5" fill="white" fillOpacity="0.14" stroke="white" strokeWidth="1.8" />
      <ellipse
        cx="18"
        cy="18"
        rx="13.5"
        ry="4.5"
        transform="rotate(-24 18 18)"
        stroke="url(#planet-ring)"
        strokeWidth="1.75"
      />
      <circle cx="27.5" cy="13.5" r="2" fill="#93C5FD" />
    </svg>
  )
}

export function BrandGlyph({
  brand,
  className = 'w-5 h-5',
}: {
  brand: BrandId
  className?: string
}) {
  switch (brand) {
    case 'openai':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.2" stroke="currentColor" strokeWidth="1.75" strokeOpacity="0.35" />
          <path
            d="M12 4.8L18.2 8.4V15.6L12 19.2L5.8 15.6V8.4L12 4.8Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2.6" fill="currentColor" />
        </svg>
      )
    case 'gemini':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5C12.8 8.2 15.8 11.2 21.5 12C15.8 12.8 12.8 15.8 12 21.5C11.2 15.8 8.2 12.8 2.5 12C8.2 11.2 11.2 8.2 12 2.5Z"
            fill="currentColor"
          />
        </svg>
      )
    case 'grok':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M5.5 18.5L19.5 4.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="16.8" cy="15.8" r="1.8" fill="currentColor" />
        </svg>
      )
    case 'claude':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3.2V20.8M3.2 12H20.8M5.8 5.8L18.2 18.2M18.2 5.8L5.8 18.2"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="2.6" fill="currentColor" />
        </svg>
      )
    case 'account':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="8.2" r="3.6" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M5.2 19.2C5.9 15.9 8.5 14 12 14C15.5 14 18.1 15.9 18.8 19.2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'email':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.2" y="5.5" width="17.6" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M4.5 7.2L12 12.8L19.5 7.2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'sms':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="6.5" y="2.8" width="11" height="18.4" rx="2.4" stroke="currentColor" strokeWidth="1.8" />
          <path d="M10.5 17.8H13.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M9.6 8.6L11.3 10.3L14.6 7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
  }
}
