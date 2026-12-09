import { useId } from 'react'
import { motion, useReducedMotion, useTransform } from 'motion/react'

const FLOATING_PARTICLES = [
  { id: 'p1', x: '14%', y: '22%', size: 5, color: 'cyan', duration: 6.5, delay: 0 },
  { id: 'p2', x: '84%', y: '19%', size: 4, color: 'violet', duration: 7.5, delay: 0.8 },
  { id: 'p3', x: '89%', y: '66%', size: 6, color: 'cyan', duration: 8.2, delay: 0.4 },
  { id: 'p4', x: '11%', y: '72%', size: 4, color: 'violet', duration: 7.0, delay: 1.2 },
  { id: 'p5', x: '29%', y: '10%', size: 3, color: 'white', duration: 5.8, delay: 0.3 },
  { id: 'p6', x: '72%', y: '86%', size: 4, color: 'cyan', duration: 6.8, delay: 1.5 },
  { id: 'p7', x: '52%', y: '6%', size: 3, color: 'violet', duration: 7.4, delay: 0.6 },
  { id: 'p8', x: '22%', y: '88%', size: 3, color: 'white', duration: 6.1, delay: 1.1 },
]

/**
 * Abstract 3D-inspired geometric energy core built with layered CSS 3D planes,
 * precision SVG telemetry rings, glass surfaces, and Motion depth parallax.
 */
export default function EnergyCoreVisual({ pointerX, pointerY }) {
  const uid = useId()
  const shouldReduceMotion = useReducedMotion()

  const violetCyanId = `core-vc-${uid}`
  const cyanVioletId = `core-cv-${uid}`
  const coreFacetId = `core-facet-${uid}`
  const auraGlowId = `core-aura-${uid}`

  // Smooth parallax transforms driven by parent hero pointer coordinates
  const tiltY = useTransform(pointerX, [-0.5, 0.5], [-10, 10])
  const tiltX = useTransform(pointerY, [-0.5, 0.5], [10, -10])
  const deepShiftX = useTransform(pointerX, [-0.5, 0.5], [-14, 14])
  const deepShiftY = useTransform(pointerY, [-0.5, 0.5], [-14, 14])
  const fgShiftX = useTransform(pointerX, [-0.5, 0.5], [12, -12])
  const fgShiftY = useTransform(pointerY, [-0.5, 0.5], [12, -12])

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
      aria-hidden="true"
      className="relative mx-auto flex aspect-square w-full max-w-[340px] items-center justify-center select-none sm:max-w-[440px] lg:max-w-[520px]"
      style={{ perspective: '1200px' }}
    >
      {/* Architectural Grid & Radial Reticle Backdrop */}
      <div className="pointer-events-none absolute -inset-4 overflow-hidden rounded-full [mask-image:radial-gradient(circle_at_center,black_38%,transparent_72%)]">
        <div className="bg-nexora-grid h-full w-full opacity-90" />
      </div>

      {/* Atmospheric Violet & Cyan Lighting Wash */}
      <motion.div
        style={shouldReduceMotion ? undefined : { x: deepShiftX, y: deepShiftY }}
        className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle_at_38%_36%,rgba(102,85,255,0.34),transparent_58%),radial-gradient(circle_at_68%_65%,rgba(56,217,255,0.24),transparent_55%)] blur-2xl"
      />

      {/* Precision SVG Coordinate Crosshairs */}
      <svg
        viewBox="0 0 500 500"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
      >
        <circle
          cx="250"
          cy="250"
          r="218"
          stroke="rgba(154,168,199,0.12)"
          strokeDasharray="3 9"
        />
        <circle
          cx="250"
          cy="250"
          r="165"
          stroke="rgba(102,85,255,0.14)"
          strokeDasharray="1 7"
        />
        <path
          d="M250 18V46M250 454V482M18 250H46M454 250H482"
          stroke="rgba(56,217,255,0.35)"
          strokeWidth="1.2"
        />
        <path
          d="M90 90L106 106M410 90L394 106M90 410L106 394M410 410L394 394"
          stroke="rgba(154,168,199,0.22)"
          strokeWidth="1"
        />
      </svg>

      {/* Main Interactive 3D Floating Assembly */}
      <motion.div
        style={
          shouldReduceMotion
            ? { transformStyle: 'preserve-3d' }
            : {
                rotateX: tiltX,
                rotateY: tiltY,
                transformStyle: 'preserve-3d',
              }
        }
        className="relative flex h-[84%] w-[84%] items-center justify-center"
      >
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: [-9, 9, -9],
                }
          }
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="relative flex h-full w-full items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Outer Orbital Telemetry Ring (Slow Clockwise) */}
          <motion.div
            animate={shouldReduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <svg viewBox="0 0 420 420" fill="none" className="h-full w-full">
              <defs>
                <linearGradient id={violetCyanId} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6655FF" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#38D9FF" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#6655FF" stopOpacity="0.1" />
                </linearGradient>
                <linearGradient id={cyanVioletId} x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#38D9FF" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#6655FF" stopOpacity="0.15" />
                </linearGradient>
              </defs>

              <circle
                cx="210"
                cy="210"
                r="196"
                stroke={`url(#${violetCyanId})`}
                strokeWidth="1.2"
                strokeDasharray="110 24 18 24"
              />
              <circle
                cx="210"
                cy="210"
                r="182"
                stroke="rgba(154,168,199,0.16)"
                strokeWidth="1"
                strokeDasharray="2 10"
              />
              {/* Orbital Satellite Nodes */}
              <circle cx="210" cy="14" r="4.5" fill="#38D9FF" />
              <circle cx="210" cy="14" r="10" fill="#38D9FF" fillOpacity="0.22" />
              <circle cx="380" cy="308" r="4" fill="#6655FF" />
              <circle cx="380" cy="308" r="9" fill="#6655FF" fillOpacity="0.28" />
            </svg>
          </motion.div>

          {/* Tilted Translucent Glass Ring 1 (3D Plane) */}
          <div
            className="pointer-events-none absolute inset-[9%] flex items-center justify-center"
            style={{ transform: 'rotateX(64deg) rotateY(-22deg)' }}
          >
            <motion.div
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
              className="relative h-full w-full rounded-full border border-cyan-neon/40 bg-gradient-to-tr from-violet-electric/15 via-transparent to-cyan-neon/20 shadow-[0_0_32px_rgba(56,217,255,0.2),inset_0_0_24px_rgba(102,85,255,0.22)] backdrop-blur-[2px]"
            >
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-neon shadow-[0_0_14px_#38D9FF]" />
            </motion.div>
          </div>

          {/* Tilted Translucent Glass Ring 2 (Counter-Inclined 3D Plane) */}
          <div
            className="pointer-events-none absolute inset-[13%] flex items-center justify-center"
            style={{ transform: 'rotateX(-58deg) rotateY(28deg)' }}
          >
            <motion.div
              animate={shouldReduceMotion ? undefined : { rotate: -360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              className="relative h-full w-full rounded-full border border-violet-electric/55 bg-gradient-to-bl from-cyan-neon/10 via-indigo-deep/20 to-violet-electric/25 shadow-[0_0_36px_rgba(102,85,255,0.28),inset_0_0_22px_rgba(56,217,255,0.16)]"
            >
              <span className="absolute right-6 bottom-6 h-2.5 w-2.5 rounded-full bg-violet-bright shadow-[0_0_12px_#8174FF]" />
            </motion.div>
          </div>

          {/* Inner Counter-Rotating Harmonic SVG Ring */}
          <motion.div
            animate={shouldReduceMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-[18%] flex items-center justify-center"
          >
            <svg viewBox="0 0 280 280" fill="none" className="h-full w-full">
              <circle
                cx="140"
                cy="140"
                r="128"
                stroke={`url(#${cyanVioletId})`}
                strokeWidth="1.5"
                strokeDasharray="48 16 10 16"
              />
              <circle
                cx="140"
                cy="140"
                r="112"
                stroke="rgba(248,250,255,0.16)"
                strokeWidth="0.9"
                strokeDasharray="6 14"
              />
            </svg>
          </motion.div>

          {/* Central Luminous Glass & Plasma Core Sphere */}
          <div className="relative flex h-[44%] w-[44%] items-center justify-center rounded-full">
            {/* Outer Volumetric Halo */}
            <motion.div
              animate={
                shouldReduceMotion
                  ? undefined
                  : { scale: [1, 1.07, 1], opacity: [0.75, 0.95, 0.75] }
              }
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(102,85,255,0.48)_0%,rgba(56,217,255,0.24)_45%,transparent_72%)] blur-xl"
            />

            {/* Frosted Glass Sphere Shell with Specular Reflections */}
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border border-white/25 bg-[radial-gradient(circle_at_30%_26%,rgba(248,250,255,0.34)_0%,rgba(56,217,255,0.26)_24%,rgba(102,85,255,0.42)_58%,rgba(15,21,42,0.92)_100%)] shadow-[inset_0_4px_20px_rgba(248,250,255,0.35),inset_0_-18px_32px_rgba(9,13,24,0.85),0_0_48px_rgba(102,85,255,0.48),0_0_24px_rgba(56,217,255,0.3)] backdrop-blur-md">
              {/* Top-left curved specular highlight */}
              <div className="pointer-events-none absolute top-[10%] left-[14%] h-[34%] w-[48%] -rotate-24 rounded-full bg-gradient-to-b from-white/55 to-transparent blur-[2px]" />

              {/* Bottom-right cyan fresnel rim reflection */}
              <div className="pointer-events-none absolute right-[8%] bottom-[8%] h-[42%] w-[42%] rounded-full bg-[radial-gradient(circle,rgba(56,217,255,0.45)_0%,transparent_70%)] blur-[3px]" />

              {/* Inner Rotating Polyhedral Wireframe Core */}
              <motion.svg
                viewBox="0 0 160 160"
                fill="none"
                animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                className="relative z-10 h-[76%] w-[76%]"
              >
                <defs>
                  <linearGradient id={coreFacetId} x1="20" y1="20" x2="140" y2="140">
                    <stop offset="0%" stopColor="#F8FAFF" stopOpacity="0.9" />
                    <stop offset="50%" stopColor="#38D9FF" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#6655FF" stopOpacity="0.9" />
                  </linearGradient>
                  <radialGradient id={auraGlowId} cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="38%" stopColor="#38D9FF" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#6655FF" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Hexagonal geodesic lattice */}
                <polygon
                  points="80,14 137,47 137,113 80,146 23,113 23,47"
                  stroke={`url(#${coreFacetId})`}
                  strokeWidth="1.2"
                  fill="rgba(102,85,255,0.12)"
                />
                <polygon
                  points="80,32 122,80 80,128 38,80"
                  stroke="#38D9FF"
                  strokeOpacity="0.75"
                  strokeWidth="1.1"
                  fill="rgba(56,217,255,0.08)"
                />
                <path
                  d="M80 14V146M23 47L137 113M137 47L23 113"
                  stroke="rgba(248,250,255,0.28)"
                  strokeWidth="0.9"
                />
                <circle cx="80" cy="80" r="26" fill={`url(#${auraGlowId})`} />
              </motion.svg>
            </div>
          </div>

          {/* Floating Energy Particles */}
          {FLOATING_PARTICLES.map((particle) => {
            const colorClass =
              particle.color === 'cyan'
                ? 'bg-cyan-neon shadow-[0_0_10px_#38D9FF]'
                : particle.color === 'violet'
                  ? 'bg-violet-bright shadow-[0_0_10px_#6655FF]'
                  : 'bg-crisp-white shadow-[0_0_8px_rgba(248,250,255,0.8)]'

            return (
              <motion.span
                key={particle.id}
                style={{
                  left: particle.x,
                  top: particle.y,
                  width: particle.size,
                  height: particle.size,
                }}
                animate={
                  shouldReduceMotion
                    ? undefined
                    : {
                        y: [-7, 7, -7],
                        x: [-3, 3, -3],
                        opacity: [0.5, 1, 0.5],
                      }
                }
                transition={{
                  duration: particle.duration,
                  delay: particle.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className={`pointer-events-none absolute rounded-full ${colorClass}`}
              />
            )
          })}
        </motion.div>

        {/* Grounding Volumetric Shadow Reflection */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : { scaleX: [0.94, 1.04, 0.94], opacity: [0.45, 0.65, 0.45] }
          }
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -bottom-5 left-1/2 h-8 w-[58%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(102,85,255,0.38)_0%,rgba(56,217,255,0.16)_45%,transparent_75%)] blur-md"
        />
      </motion.div>

      {/* Technical HUD Data Labels (Foreground Parallax Layer) */}
      <motion.div
        style={shouldReduceMotion ? undefined : { x: fgShiftX, y: fgShiftY }}
        className="pointer-events-none absolute inset-0"
      >
        {/* Top-Left Telemetry Readout */}
        <div className="glass-surface absolute top-[6%] left-[2%] rounded-xl px-3 py-2 sm:top-[8%] sm:left-0">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-neon shadow-[0_0_8px_#38D9FF]" />
            <span className="font-mono text-[10px] font-medium tracking-[0.16em] text-crisp-white uppercase sm:text-[11px]">
              NX-CORE // V4.2
            </span>
          </div>
          <p className="mt-0.5 font-mono text-[9px] tracking-[0.12em] text-slate-blue sm:text-[10px]">
            QUANTUM SYNC · 99.98%
          </p>
        </div>

        {/* Bottom-Right Telemetry Readout */}
        <div className="glass-surface absolute right-[2%] bottom-[8%] rounded-xl px-3 py-2 sm:right-0 sm:bottom-[10%]">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[10px] font-medium tracking-[0.16em] text-cyan-soft uppercase sm:text-[11px]">
              MESH LATENCY
            </span>
            <span className="font-mono text-[10px] font-semibold text-crisp-white sm:text-[11px]">
              0.4 ms
            </span>
          </div>
          <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-violet-electric to-cyan-neon" />
          </div>
        </div>

        {/* Subtle Corner Technical Marker */}
        <div className="hidden items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-slate-muted uppercase sm:absolute sm:top-[14%] sm:right-[4%] sm:flex">
          <span className="h-px w-5 bg-white/20" />
          <span>SYS.01 // 4.8 THz</span>
        </div>
      </motion.div>
    </motion.div>
  )
}
