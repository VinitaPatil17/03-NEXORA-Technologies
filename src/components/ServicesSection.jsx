import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import {
  CloudOrbitVisual,
  NeuralNetworkVisual,
  TransformationVisual,
  WebInterfaceVisual,
} from './ServiceVisuals'

const EASE_NEXORA = [0.16, 1, 0.3, 1]

const SERVICES = [
  {
    id: 'ai-systems',
    number: '01',
    title: 'AI & INTELLIGENT SYSTEMS',
    label: 'NEURAL // AUTOMATION',
    description:
      'Transform data into decisions with intelligent automation, AI-powered applications and smarter digital workflows.',
    spanClass: 'lg:col-span-7',
    layoutClass: 'lg:grid-cols-[1.05fr_0.95fr] lg:items-center',
    accent: 'violet',
    Visual: NeuralNetworkVisual,
  },
  {
    id: 'web-development',
    number: '02',
    title: 'WEB DEVELOPMENT',
    label: 'ARCHITECTURE // INTERFACES',
    description:
      'Build powerful digital experiences with modern architecture, responsive interfaces and performance-driven engineering.',
    spanClass: 'lg:col-span-5',
    layoutClass: 'flex-col-reverse justify-between',
    accent: 'cyan',
    Visual: WebInterfaceVisual,
  },
  {
    id: 'cloud-infrastructure',
    number: '03',
    title: 'CLOUD & INFRASTRUCTURE',
    label: 'SCALE // RESILIENCE',
    description:
      'Create scalable, reliable digital foundations through cloud architecture, deployment and infrastructure engineering.',
    spanClass: 'lg:col-span-5',
    layoutClass: 'flex-col-reverse justify-between',
    accent: 'violet-cyan',
    Visual: CloudOrbitVisual,
  },
  {
    id: 'digital-transformation',
    number: '04',
    title: 'DIGITAL TRANSFORMATION',
    label: 'STRATEGY // EVOLUTION',
    description:
      'Modernize business operations through thoughtful technology strategy, connected systems and digital innovation.',
    spanClass: 'lg:col-span-7',
    layoutClass: 'lg:grid-cols-[1.05fr_0.95fr] lg:items-center',
    accent: 'cyan-violet',
    Visual: TransformationVisual,
  },
]

const ACCENT_STYLES = {
  violet: {
    borderHover: 'hover:border-violet-electric/55 focus-within:border-violet-electric/55',
    glowHover:
      'hover:shadow-[0_24px_56px_-20px_rgba(102,85,255,0.38)] focus-within:shadow-[0_24px_56px_-20px_rgba(102,85,255,0.38)]',
    topBar: 'from-violet-electric via-violet-bright/50 to-transparent',
    dot: 'bg-violet-electric shadow-[0_0_10px_#6655FF]',
    ctaText: 'group-hover:text-violet-bright',
  },
  cyan: {
    borderHover: 'hover:border-cyan-neon/55 focus-within:border-cyan-neon/55',
    glowHover:
      'hover:shadow-[0_24px_56px_-20px_rgba(56,217,255,0.32)] focus-within:shadow-[0_24px_56px_-20px_rgba(56,217,255,0.32)]',
    topBar: 'from-cyan-neon via-cyan-soft/45 to-transparent',
    dot: 'bg-cyan-neon shadow-[0_0_10px_#38D9FF]',
    ctaText: 'group-hover:text-cyan-soft',
  },
  'violet-cyan': {
    borderHover: 'hover:border-violet-bright/55 focus-within:border-violet-bright/55',
    glowHover:
      'hover:shadow-[0_24px_56px_-20px_rgba(102,85,255,0.34)] focus-within:shadow-[0_24px_56px_-20px_rgba(102,85,255,0.34)]',
    topBar: 'from-violet-electric via-cyan-neon/60 to-transparent',
    dot: 'bg-cyan-neon shadow-[0_0_10px_#38D9FF]',
    ctaText: 'group-hover:text-cyan-soft',
  },
  'cyan-violet': {
    borderHover: 'hover:border-cyan-neon/55 focus-within:border-cyan-neon/55',
    glowHover:
      'hover:shadow-[0_24px_56px_-20px_rgba(56,217,255,0.34)] focus-within:shadow-[0_24px_56px_-20px_rgba(56,217,255,0.34)]',
    topBar: 'from-cyan-neon via-violet-electric/70 to-transparent',
    dot: 'bg-violet-bright shadow-[0_0_10px_#8174FF]',
    ctaText: 'group-hover:text-cyan-soft',
  },
}

function ServiceCard({ service, index, reducedMotion }) {
  const [isActive, setIsActive] = useState(false)
  const theme = ACCENT_STYLES[service.accent]
  const VisualComponent = service.Visual
  const isWide = service.spanClass.includes('col-span-7')

  return (
    <motion.article
      initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.75,
        delay: 0.08 + index * 0.1,
        ease: EASE_NEXORA,
      }}
      whileHover={reducedMotion ? undefined : { y: -6 }}
      onMouseEnter={() => setIsActive(true)}
      onMouseLeave={() => setIsActive(false)}
      onFocus={() => setIsActive(true)}
      onBlur={() => setIsActive(false)}
      className={`glass-surface group relative overflow-hidden rounded-3xl p-6 transition-[border-color,box-shadow,background-color] duration-300 sm:p-8 ${service.spanClass} ${theme.borderHover} ${theme.glowHover}`}
    >
      {/* Top Glowing Rim Line */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r opacity-65 transition-opacity duration-300 group-hover:opacity-100 ${theme.topBar}`}
      />

      {/* Oversized Translucent Background Number */}
      <span
        aria-hidden="true"
        className="font-display pointer-events-none absolute -right-2 -bottom-5 text-[7rem] leading-none font-bold tracking-tighter text-white/[0.035] select-none transition-colors duration-500 group-hover:text-white/[0.06] sm:text-[8.5rem]"
      >
        {service.number}
      </span>

      <div
        className={`relative z-10 h-full gap-7 ${
          isWide ? `grid grid-cols-1 ${service.layoutClass}` : `flex ${service.layoutClass}`
        }`}
      >
        {/* Text & Action Column */}
        <div className="flex h-full flex-col justify-between">
          <div>
            {/* Technical Label */}
            <div className="mb-5 inline-flex items-center gap-2.5">
              <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${theme.dot}`} />
              <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-slate-blue uppercase">
                {service.number} // {service.label}
              </span>
            </div>

            <h3 className="font-display text-xl font-bold tracking-[0.02em] text-crisp-white uppercase sm:text-2xl">
              {service.title}
            </h3>

            <p className="mt-4 max-w-[34rem] text-sm leading-relaxed text-slate-blue sm:text-base">
              {service.description}
            </p>
          </div>

          <div className="mt-7 pt-2">
            <a
              href="#contact"
              aria-label={`Discuss ${service.title}`}
              className={`inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-midnight/50 px-4 py-2 text-xs font-semibold tracking-[0.12em] text-crisp-white uppercase transition-colors duration-300 hover:border-white/25 hover:bg-indigo-deep/80 ${theme.ctaText}`}
            >
              <span>Explore Capability</span>
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5"
              >
                <path d="M4.167 10h11.666" />
                <path d="M10.833 5 15.833 10l-5 5" />
              </svg>
            </a>
          </div>
        </div>

        {/* Distinct Interactive Visual Illustration */}
        <div className="w-full">
          <VisualComponent isHovered={isActive} reducedMotion={reducedMotion} />
        </div>
      </div>
    </motion.article>
  )
}

/**
 * Interactive Services section featuring an asymmetric 2-column grid
 * of four distinct technical capability cards.
 */
export default function ServicesSection() {
  const shouldReduceMotion = useReducedMotion()

  const headerVariants = {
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
      id="services"
      aria-labelledby="services-heading"
      className="section-nexora relative w-full overflow-x-clip"
    >
      {/* Top Separator & Atmospheric Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_15%_30%,rgba(102,85,255,0.1),transparent_70%),radial-gradient(ellipse_55%_45%_at_85%_75%,rgba(56,217,255,0.08),transparent_70%)]"
      />

      <div className="container-nexora relative z-10 flex flex-col gap-14 lg:gap-16">
        {/* Section Introduction */}
        <div className="grid grid-cols-1 items-end gap-8 border-b border-white/10 pb-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            variants={headerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0}
            className="lg:col-span-7"
          >
            <div className="glass-pill mb-6 inline-flex items-center gap-2.5 px-4 py-1.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-cyan-neon shadow-[0_0_10px_#38D9FF]"
              />
              <span className="font-mono text-xs font-medium tracking-[0.22em] text-crisp-white uppercase">
                WHAT WE DO
              </span>
            </div>

            <h2
              id="services-heading"
              className="font-display text-[clamp(2.35rem,5.2vw,4.5rem)] leading-[1.0] font-bold tracking-[-0.03em] text-crisp-white uppercase"
            >
              <span className="block">TECHNOLOGY</span>
              <span className="text-gradient-accent mt-1 block">
                WITH PURPOSE.
              </span>
            </h2>
          </motion.div>

          <motion.div
            variants={headerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.12}
            className="lg:col-span-5"
          >
            <p className="mb-3 font-mono text-[11px] tracking-[0.2em] text-slate-muted uppercase">
              CAPABILITIES // 04 CORE DISCIPLINES
            </p>
            <p className="text-base leading-relaxed text-slate-blue sm:text-lg sm:leading-relaxed">
              From intelligent systems to powerful digital experiences, we
              engineer solutions that help ambitious businesses evolve.
            </p>
          </motion.div>
        </div>

        {/* Asymmetric 2-Column Service Cards Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              reducedMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
