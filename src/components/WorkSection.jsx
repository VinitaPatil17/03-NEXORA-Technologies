import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import {
  OrbitFinanceMockup,
  PulseHealthMockup,
  VelocityCloudMockup,
} from './WorkMockups'

const EASE_NEXORA = [0.16, 1, 0.3, 1]

const PROJECTS = [
  {
    id: 'orbit-finance',
    number: '01',
    title: 'ORBIT FINANCE',
    category: 'FINTECH / DIGITAL EXPERIENCE',
    description:
      'A modern financial dashboard concept designed to make complex financial information feel clear, intuitive and accessible.',
    featured: true,
    accent: 'violet',
    Mockup: OrbitFinanceMockup,
  },
  {
    id: 'pulse-health',
    number: '02',
    title: 'PULSE HEALTH',
    category: 'HEALTHCARE / DIGITAL PLATFORM',
    description:
      'A connected healthcare platform concept focused on simplifying digital experiences and making information easier to navigate.',
    featured: false,
    spanClass: 'lg:col-span-7',
    accent: 'cyan',
    Mockup: PulseHealthMockup,
  },
  {
    id: 'velocity-cloud',
    number: '03',
    title: 'VELOCITY CLOUD',
    category: 'CLOUD / TECHNOLOGY',
    description:
      'A cloud infrastructure dashboard concept that turns complex systems into a clear and manageable visual experience.',
    featured: false,
    spanClass: 'lg:col-span-5',
    accent: 'violet',
    Mockup: VelocityCloudMockup,
  },
]

function ProjectCard({ project, index, reducedMotion }) {
  const [isActive, setIsActive] = useState(false)
  const MockupComponent = project.Mockup
  const isCyan = project.accent === 'cyan'

  const borderHover = isCyan
    ? 'hover:border-cyan-neon/50 focus-within:border-cyan-neon/50'
    : 'hover:border-violet-electric/55 focus-within:border-violet-electric/55'

  const shadowHover = isCyan
    ? 'hover:shadow-[0_26px_64px_-22px_rgba(56,217,255,0.3)] focus-within:shadow-[0_26px_64px_-22px_rgba(56,217,255,0.3)]'
    : 'hover:shadow-[0_26px_64px_-22px_rgba(102,85,255,0.36)] focus-within:shadow-[0_26px_64px_-22px_rgba(102,85,255,0.36)]'

  const topLineGradient = isCyan
    ? 'from-cyan-neon via-violet-electric/45 to-transparent'
    : 'from-violet-electric via-cyan-neon/55 to-transparent'

  return (
    <motion.article
      initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.78,
        delay: 0.06 + index * 0.1,
        ease: EASE_NEXORA,
      }}
      whileHover={reducedMotion ? undefined : { y: -5 }}
      onMouseEnter={() => setIsActive(true)}
      onMouseLeave={() => setIsActive(false)}
      onFocus={() => setIsActive(true)}
      onBlur={() => setIsActive(false)}
      className={`glass-surface group relative overflow-hidden rounded-3xl p-6 transition-[border-color,box-shadow] duration-300 sm:p-8 lg:p-10 ${
        project.featured ? 'lg:col-span-12' : project.spanClass
      } ${borderHover} ${shadowHover}`}
    >
      {/* Top Edge Rim Light */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r opacity-70 transition-opacity duration-300 group-hover:opacity-100 ${topLineGradient}`}
      />

      {project.featured ? (
        /* Featured Editorial Showcase Layout (Project 01) */
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              {/* Badges Row */}
              <div className="mb-5 flex flex-wrap items-center gap-2.5">
                <span className="glass-pill inline-flex items-center gap-2 border-cyan-neon/35 px-3 py-1 font-mono text-[10px] font-medium tracking-[0.16em] text-cyan-soft uppercase">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-cyan-neon shadow-[0_0_8px_#38D9FF]"
                  />
                  CONCEPT PROJECT
                </span>
                <span className="font-mono text-[10px] tracking-[0.18em] text-slate-muted uppercase">
                  FEATURED // {project.number}
                </span>
              </div>

              <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-violet-bright uppercase">
                {project.category}
              </p>

              <h3 className="font-display mt-3 text-3xl font-bold tracking-[-0.02em] text-crisp-white uppercase sm:text-4xl">
                {project.title}
              </h3>

              <p className="mt-4 max-w-[34rem] text-sm leading-relaxed text-slate-blue sm:text-base">
                {project.description}
              </p>
            </div>

            <div className="mt-8">
              <a
                href="#contact"
                aria-label={`Explore ${project.title} concept`}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-midnight/60 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-crisp-white uppercase transition-colors duration-300 hover:border-cyan-neon/50 hover:bg-indigo-deep/80 hover:text-cyan-soft"
              >
                <span>Explore Concept</span>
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

          <div className="lg:col-span-7">
            <MockupComponent isHovered={isActive} reducedMotion={reducedMotion} />
          </div>
        </div>
      ) : (
        /* Asymmetric Secondary Showcase Cards (Projects 02 & 03) */
        <div className="flex h-full flex-col justify-between gap-7">
          <MockupComponent isHovered={isActive} reducedMotion={reducedMotion} />

          <div className="flex flex-1 flex-col justify-between">
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="glass-pill inline-flex items-center gap-2 border-white/15 px-3 py-1 font-mono text-[10px] font-medium tracking-[0.16em] text-cyan-soft uppercase">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      isCyan
                        ? 'bg-cyan-neon shadow-[0_0_8px_#38D9FF]'
                        : 'bg-violet-electric shadow-[0_0_8px_#6655FF]'
                    }`}
                  />
                  CONCEPT PROJECT
                </span>
                <span className="font-mono text-[10px] tracking-[0.18em] text-slate-muted uppercase">
                  CONCEPT // {project.number}
                </span>
              </div>

              <p
                className={`font-mono text-[11px] font-medium tracking-[0.18em] uppercase ${
                  isCyan ? 'text-cyan-soft' : 'text-violet-bright'
                }`}
              >
                {project.category}
              </p>

              <h3 className="font-display mt-2 text-2xl font-bold tracking-[-0.02em] text-crisp-white uppercase sm:text-3xl">
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-blue sm:text-base">
                {project.description}
              </p>
            </div>

            <div className="mt-7 pt-1">
              <a
                href="#contact"
                aria-label={`Explore ${project.title} concept`}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-midnight/60 px-4 py-2 text-xs font-semibold tracking-[0.14em] text-crisp-white uppercase transition-colors duration-300 hover:border-cyan-neon/50 hover:bg-indigo-deep/80 hover:text-cyan-soft"
              >
                <span>View Concept</span>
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
        </div>
      )}
    </motion.article>
  )
}

/**
 * Editorial Work / Selected Concept Projects showcase section for NEXORA Technologies.
 */
export default function WorkSection() {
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
      id="work"
      aria-labelledby="work-heading"
      className="section-nexora relative w-full overflow-x-clip"
    >
      {/* Top Hairline & Atmospheric Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_80%_20%,rgba(102,85,255,0.11),transparent_70%),radial-gradient(ellipse_55%_45%_at_20%_80%,rgba(56,217,255,0.08),transparent_70%)]"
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
                className="h-2 w-2 rounded-full bg-violet-electric shadow-[0_0_10px_#6655FF]"
              />
              <span className="font-mono text-xs font-medium tracking-[0.22em] text-crisp-white uppercase">
                SELECTED WORK
              </span>
            </div>

            <h2
              id="work-heading"
              className="font-display text-[clamp(2.35rem,5.2vw,4.5rem)] leading-[1.0] font-bold tracking-[-0.03em] text-crisp-white uppercase"
            >
              <span className="block">IDEAS INTO</span>
              <span className="text-gradient-accent mt-1 block">IMPACT.</span>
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
            <p className="mb-3 font-mono text-[11px] tracking-[0.2em] text-cyan-soft uppercase">
              CONCEPTUAL EXPLORATIONS // ORIGINAL STUDIES
            </p>
            <p className="text-base leading-relaxed text-slate-blue sm:text-lg sm:leading-relaxed">
              A glimpse into the digital experiences, intelligent systems and
              technology concepts we love bringing to life.
            </p>
          </motion.div>
        </div>

        {/* Editorial Portfolio Grid: Featured 12-Col + Asymmetric 7/5 */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              reducedMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
