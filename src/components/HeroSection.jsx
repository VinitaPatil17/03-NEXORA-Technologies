import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import EnergyCoreVisual from './EnergyCoreVisual'

const EASE_NEXORA = [0.16, 1, 0.3, 1]

/**
 * Full-screen asymmetrical NEXORA Technologies hero section featuring
 * kinetic Space Grotesk typography, dual CTAs, and the 3D Energy Core visual.
 */
export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion()

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const pointerX = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.5 })
  const pointerY = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.5 })

  const handlePointerMove = (event) => {
    if (shouldReduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    const normalizedX = (event.clientX - rect.left) / rect.width - 0.5
    const normalizedY = (event.clientY - rect.top) / rect.height - 0.5
    rawX.set(normalizedX)
    rawY.set(normalizedY)
  }

  const handlePointerLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  const fadeUpVariants = {
    hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    visible: (delay = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.75,
        delay,
        ease: EASE_NEXORA,
      },
    }),
  }

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-[calc(100dvh-4.5rem)] w-full items-center overflow-x-clip py-14 sm:py-20 lg:py-24"
    >
      {/* Subtle radial vignette and architectural grid highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_75%_45%,rgba(102,85,255,0.14),transparent_70%),radial-gradient(ellipse_50%_45%_at_18%_25%,rgba(56,217,255,0.08),transparent_65%)]"
      />

      <div className="container-nexora relative z-10 grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12 xl:gap-16">
        {/* Left Column — Narrative & CTAs */}
        <div className="flex flex-col items-start text-left">
          {/* Eyebrow Label */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            custom={0.04}
            className="glass-pill mb-7 inline-flex items-center gap-2.5 px-4 py-1.5"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-cyan-neon shadow-[0_0_10px_#38D9FF]"
            />
            <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-slate-blue uppercase sm:text-xs">
              INDEPENDENT TECHNOLOGY &amp; DIGITAL INNOVATION
            </span>
          </motion.div>

          {/* Main Oversized Headline */}
          <motion.h1
            id="hero-heading"
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            custom={0.14}
            className="font-display text-[clamp(2.85rem,7.2vw,5.75rem)] leading-[0.98] font-bold tracking-[-0.035em] text-crisp-white uppercase"
          >
            <span className="block">ENGINEERING</span>
            <span className="text-gradient-sweep mt-1 block drop-shadow-[0_0_24px_rgba(102,85,255,0.4)]">
              WHAT&apos;S NEXT.
            </span>
          </motion.h1>

          {/* Supporting Copy */}
          <motion.p
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            custom={0.26}
            className="mt-7 max-w-[36rem] text-base leading-relaxed text-slate-blue sm:text-lg sm:leading-relaxed"
          >
            We transform ambitious ideas into intelligent digital experiences
            through technology, creativity and innovation.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            custom={0.36}
            className="mt-10 flex w-full flex-col items-stretch gap-4 sm:w-auto sm:flex-row sm:items-center"
          >
            {/* Primary CTA */}
            <motion.a
              href="#services"
              whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.015 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
              transition={{ duration: 0.22, ease: EASE_NEXORA }}
              className="glow-violet group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full border border-violet-bright/60 bg-violet-electric px-7 py-4 text-sm font-semibold tracking-wide text-crisp-white hover:border-cyan-neon/70 hover:bg-[#7363FF] sm:text-base"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
              <span className="relative z-10">Explore Our Capabilities</span>
              <motion.svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="relative z-10 h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5"
              >
                <path d="M4.167 10h11.666" />
                <path d="M10.833 5 15.833 10l-5 5" />
              </motion.svg>
            </motion.a>

            {/* Secondary CTA */}
            <motion.a
              href="#work"
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
              transition={{ duration: 0.22, ease: EASE_NEXORA }}
              className="glass-surface inline-flex items-center justify-center gap-2.5 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold tracking-wide text-crisp-white hover:border-cyan-neon/50 hover:bg-indigo-deep/80 hover:text-cyan-soft sm:text-base"
            >
              <span>See Our Work</span>
            </motion.a>
          </motion.div>
        </div>

        {/* Right Column — 3D-Inspired Energy Core Visual */}
        <div className="relative flex w-full items-center justify-center lg:justify-end">
          <EnergyCoreVisual pointerX={pointerX} pointerY={pointerY} />
        </div>
      </div>
    </section>
  )
}
