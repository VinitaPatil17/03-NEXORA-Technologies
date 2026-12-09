import { useId } from 'react'

/**
 * Custom geometric NEXORA emblem and wordmark.
 */
export default function NexoraLogo({ className = '' }) {
  const uid = useId()
  const primaryGradId = `nexora-n-primary-${uid}`
  const accentGradId = `nexora-n-accent-${uid}`

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-indigo-deep/70 shadow-[0_0_24px_-6px_rgba(102,85,255,0.55)]">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="h-6 w-6"
        >
          <defs>
            <linearGradient
              id={primaryGradId}
              x1="6"
              y1="6"
              x2="30"
              y2="30"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#6655FF" />
              <stop offset="55%" stopColor="#8174FF" />
              <stop offset="100%" stopColor="#38D9FF" />
            </linearGradient>
            <linearGradient
              id={accentGradId}
              x1="9"
              y1="8"
              x2="27"
              y2="28"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#F8FAFF" />
              <stop offset="100%" stopColor="#38D9FF" />
            </linearGradient>
          </defs>

          {/* Outer geometric chamfered frame */}
          <path
            d="M8.5 4.5H27.5L31.5 8.5V27.5L27.5 31.5H8.5L4.5 27.5V8.5L8.5 4.5Z"
            stroke={`url(#${primaryGradId})`}
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />

          {/* Geometric N left pillar */}
          <path
            d="M10.25 26.5V9.5H13.9L13.9 26.5H10.25Z"
            fill="#F8FAFF"
          />

          {/* Geometric N diagonal energy bridge */}
          <path
            d="M10.25 9.5H14.1L25.75 26.5H21.9L10.25 9.5Z"
            fill={`url(#${primaryGradId})`}
          />

          {/* Geometric N right pillar */}
          <path
            d="M22.1 26.5V9.5H25.75V26.5H22.1Z"
            fill={`url(#${accentGradId})`}
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-bold tracking-[0.14em] text-crisp-white">
          NEXORA
        </span>
        <span className="mt-0.5 font-mono text-[9px] font-medium tracking-[0.26em] text-slate-blue uppercase">
          Technologies
        </span>
      </span>
    </span>
  )
}
