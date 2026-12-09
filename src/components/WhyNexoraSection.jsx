import { useId, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const EASE_NEXORA = [0.16, 1, 0.3, 1]

const PRINCIPLES = [
  {
    id: 'purpose-driven',
    number: '01',
    title: 'PURPOSE-DRIVEN THINKING',
    shortLabel: 'PURPOSE',
    description:
      'Every solution begins with understanding the problem and identifying what truly matters.',
    accent: 'violet',
    node: { x: 105, y: 86, coord: 'NX-01 // 045°' },
    path: 'M 280 200 C 210 200, 165 130, 105 86',
  },
  {
    id: 'engineering-excellence',
    number: '02',
    title: 'ENGINEERING EXCELLENCE',
    shortLabel: 'EXCELLENCE',
    description:
      'We focus on thoughtful architecture, clean execution and technology built to scale.',
    accent: 'cyan',
    node: { x: 455, y: 86, coord: 'NX-02 // 135°' },
    path: 'M 280 200 C 350 200, 395 130, 455 86',
  },
  {
    id: 'intelligent-innovation',
    number: '03',
    title: 'INTELLIGENT INNOVATION',
    shortLabel: 'INNOVATION',
    description:
      'We explore emerging technologies and apply them where they create meaningful value.',
    accent: 'cyan',
    node: { x: 105, y: 314, coord: 'NX-03 // 225°' },
    path: 'M 280 200 C 210 200, 165 270, 105 314',
  },
  {
    id: 'built-for-next',
    number: '04',
    title: 'BUILT FOR WHAT’S NEXT',
    shortLabel: 'NEXT',
    description:
      'We design with adaptability in mind, helping businesses evolve as technology changes.',
    accent: 'violet',
    node: { x: 455, y: 314, coord: 'NX-04 // 315°' },
    path: 'M 280 200 C 350 200, 395 270, 455 314',
  },
]

/**
 * Interactive "THE NEXORA SYSTEM" diagram featuring a floating central prism
 * wired to four surrounding principle nodes.
 */
function NexoraSystemVisual({ activeId, onSelectPrinciple, reducedMotion }) {
  const uid = useId()
  const prismGradId = `why-prism-${uid}`
  const coreGlowId = `why-core-${uid}`
  const lineGradId = `why-line-${uid}`

  return (
    <div className="glass-surface glow-dual relative overflow-hidden rounded-3xl p-5 sm:p-7">
      <div className="bg-nexora-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_85%_85%_at_50%_50%,black_45%,transparent_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(102,85,255,0.16),transparent_62%)]" />

      {/* Top System Frame Bar */}
      <div className="relative z-10 mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 font-mono text-[10px] tracking-[0.18em] uppercase sm:text-[11px]">
        <span className="inline-flex items-center gap-2 text-crisp-white">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-cyan-neon shadow-[0_0_10px_#38D9FF]"
          />
          THE NEXORA SYSTEM
        </span>
        <span className="text-slate-muted">
          CORE MATRIX // X:280 Y:200
        </span>
      </div>

      {/* Main Interactive SVG System Map */}
      <div className="relative z-10 w-full">
        <svg
          viewBox="0 0 560 400"
          fill="none"
          role="img"
          aria-label="THE NEXORA SYSTEM: central prism connected to four core principles"
          className="h-auto w-full"
        >
          <defs>
            <linearGradient id={prismGradId} x1="220" y1="140" x2="340" y2="260" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38D9FF" />
              <stop offset="50%" stopColor="#6655FF" />
              <stop offset="100%" stopColor="#8174FF" />
            </linearGradient>
            <radialGradient id={coreGlowId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38D9FF" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#6655FF" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#090D18" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={lineGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6655FF" />
              <stop offset="100%" stopColor="#38D9FF" />
            </linearGradient>
          </defs>

          {/* Subtle Orbital Guides & Coordinate Crosshairs */}
          <circle
            cx="280"
            cy="200"
            r="164"
            stroke="rgba(154,168,199,0.14)"
            strokeDasharray="3 8"
          />
          <circle
            cx="280"
            cy="200"
            r="112"
            stroke="rgba(102,85,255,0.22)"
            strokeDasharray="6 6"
          />
          <line x1="280" y1="22" x2="280" y2="378" stroke="rgba(154,168,199,0.08)" />
          <line x1="40" y1="200" x2="520" y2="200" stroke="rgba(154,168,199,0.08)" />

          {/* Decorative Coordinate Labels */}
          <text
            x="280"
            y="32"
            textAnchor="middle"
            fill="#6E7C9E"
            fontSize="9"
            fontFamily="JetBrains Mono, ui-monospace, monospace"
            letterSpacing="2"
          >
            ARC // 00°
          </text>
          <text
            x="280"
            y="386"
            textAnchor="middle"
            fill="#6E7C9E"
            fontSize="9"
            fontFamily="JetBrains Mono, ui-monospace, monospace"
            letterSpacing="2"
          >
            NODE ARCHITECTURE // 180°
          </text>

          {/* Animated Connection Lines from Central Prism to Four Nodes */}
          {PRINCIPLES.map((item, idx) => {
            const isHighlighted = activeId === item.id
            const strokeColor = item.accent === 'cyan' ? '#38D9FF' : '#8174FF'

            return (
              <g key={item.id}>
                <path
                  d={item.path}
                  stroke="rgba(154,168,199,0.16)"
                  strokeWidth="1.2"
                />
                <motion.path
                  d={item.path}
                  stroke={isHighlighted ? strokeColor : `url(#${lineGradId})`}
                  strokeLinecap="round"
                  initial={
                    reducedMotion
                      ? { pathLength: 1, opacity: 0.7 }
                      : { pathLength: 0, opacity: 0 }
                  }
                  whileInView={{
                    pathLength: 1,
                    opacity: isHighlighted ? 1 : 0.65,
                  }}
                  animate={
                    reducedMotion
                      ? undefined
                      : {
                          strokeWidth: isHighlighted ? 2.6 : 1.4,
                          opacity: activeId ? (isHighlighted ? 1 : 0.28) : 0.65,
                        }
                  }
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    pathLength: {
                      duration: 0.9,
                      delay: 0.12 + idx * 0.1,
                      ease: EASE_NEXORA,
                    },
                    strokeWidth: { duration: 0.25 },
                    opacity: { duration: 0.25 },
                  }}
                />
              </g>
            )
          })}

          {/* Central Floating & Rotating NEXORA Prism */}
          <circle cx="280" cy="200" r="88" fill={`url(#${coreGlowId})`} />

          <motion.g
            animate={
              reducedMotion
                ? undefined
                : {
                    y: [-5, 5, -5],
                  }
            }
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Outer Rotating Prism Ring */}
            <motion.g
              animate={reducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '280px 200px' }}
            >
              <polygon
                points="280,136 335,168 335,232 280,264 225,232 225,168"
                fill="rgba(23,31,56,0.82)"
                stroke={`url(#${prismGradId})`}
                strokeWidth="2"
              />
              <polygon
                points="280,152 320,200 280,248 240,200"
                fill="rgba(102,85,255,0.16)"
                stroke="#38D9FF"
                strokeOpacity="0.8"
                strokeWidth="1.2"
              />
              <path
                d="M280 136V264M225 168L335 232M335 168L225 232"
                stroke="rgba(248,250,255,0.22)"
                strokeWidth="1"
              />
            </motion.g>

            {/* Static Crisp Geometric N Crest inside the Prism */}
            <circle
              cx="280"
              cy="200"
              r="22"
              fill="#090D18"
              stroke="rgba(248,250,255,0.35)"
              strokeWidth="1.4"
            />
            <path
              d="M272 209V191H275.8L284.2 203.2V191H288V209H284.2L275.8 196.8V209H272Z"
              fill="#F8FAFF"
            />
          </motion.g>

          {/* Four Surrounding Interactive Principle Nodes */}
          {PRINCIPLES.map((item, idx) => {
            const isHighlighted = activeId === item.id
            const isDimmed = Boolean(activeId) && !isHighlighted
            const nodeStroke = item.accent === 'cyan' ? '#38D9FF' : '#8174FF'
            const nodeHalo =
              item.accent === 'cyan'
                ? 'rgba(56, 217, 255, 0.28)'
                : 'rgba(102, 85, 255, 0.34)'

            return (
              <g
                key={item.id}
                role="button"
                tabIndex={0}
                aria-label={`Highlight principle ${item.number}: ${item.title}`}
                aria-pressed={isHighlighted}
                onMouseEnter={() => onSelectPrinciple(item.id)}
                onMouseLeave={() => onSelectPrinciple(null)}
                onFocus={() => onSelectPrinciple(item.id)}
                onBlur={() => onSelectPrinciple(null)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onSelectPrinciple(isHighlighted ? null : item.id)
                  }
                }}
                className="cursor-pointer focus-visible:outline-2 focus-visible:outline-cyan-neon"
              >
                {/* Pulsing Ambient Node Halo */}
                <motion.circle
                  cx={item.node.x}
                  cy={item.node.y}
                  r="30"
                  fill={nodeHalo}
                  animate={
                    reducedMotion
                      ? { opacity: isHighlighted ? 0.9 : 0.45 }
                      : {
                          scale: isHighlighted ? 1.25 : [1, 1.16, 1],
                          opacity: isHighlighted ? 0.95 : isDimmed ? 0.2 : [0.45, 0.78, 0.45],
                        }
                  }
                  transition={
                    isHighlighted
                      ? { duration: 0.25 }
                      : {
                          duration: 3.4,
                          delay: idx * 0.35,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }
                  }
                  style={{ transformOrigin: `${item.node.x}px ${item.node.y}px` }}
                />

                {/* Glass Node Ring */}
                <circle
                  cx={item.node.x}
                  cy={item.node.y}
                  r="20"
                  fill="#0E1426"
                  stroke={isHighlighted ? '#F8FAFF' : nodeStroke}
                  strokeWidth={isHighlighted ? 2.2 : 1.5}
                />

                {/* Index Number inside Node */}
                <text
                  x={item.node.x}
                  y={item.node.y + 4}
                  textAnchor="middle"
                  fill="#F8FAFF"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="Space Grotesk, sans-serif"
                >
                  {item.number}
                </text>

                {/* Short Label & Coordinate */}
                <text
                  x={item.node.x}
                  y={item.node.y + 36}
                  textAnchor="middle"
                  fill={isHighlighted ? '#F8FAFF' : '#9AA8C7'}
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, ui-monospace, monospace"
                  letterSpacing="1.6"
                >
                  {item.shortLabel}
                </text>
                <text
                  x={item.node.x}
                  y={item.node.y - 28}
                  textAnchor="middle"
                  fill="#6E7C9E"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, ui-monospace, monospace"
                  letterSpacing="1.4"
                >
                  {item.node.coord}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
    </div>
  )
}

/**
 * "Why NEXORA" section combining an editorial headline, the interactive
 * "THE NEXORA SYSTEM" prism diagram, and a sequenced 4-principle ledger.
 */
export default function WhyNexoraSection() {
  const [activeId, setActiveId] = useState(null)
  const shouldReduceMotion = useReducedMotion()

  const activePrinciple = PRINCIPLES.find((item) => item.id === activeId) ?? null

  const revealVariants = {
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
      id="why-nexora"
      aria-labelledby="why-nexora-heading"
      className="section-nexora relative w-full overflow-x-clip"
    >
      {/* Top Divider & Atmospheric Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_70%_30%,rgba(102,85,255,0.12),transparent_70%),radial-gradient(ellipse_45%_40%_at_18%_75%,rgba(56,217,255,0.07),transparent_68%)]"
      />

      <div className="container-nexora relative z-10 flex flex-col gap-16 lg:gap-20">
        {/* Dramatic Editorial Top Composition */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Eyebrow, Headline & Supporting Paragraph */}
          <div className="flex flex-col items-start lg:col-span-5">
            <motion.div
              variants={revealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0}
              className="glass-pill mb-6 inline-flex items-center gap-2.5 px-4 py-1.5"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-violet-electric shadow-[0_0_10px_#6655FF]"
              />
              <span className="font-mono text-xs font-medium tracking-[0.22em] text-crisp-white uppercase">
                THE NEXORA DIFFERENCE
              </span>
            </motion.div>

            <motion.h2
              id="why-nexora-heading"
              variants={revealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.1}
              className="font-display text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.0] font-bold tracking-[-0.03em] text-crisp-white uppercase"
            >
              <span className="block">THINK BIGGER.</span>
              <span className="block">BUILD SMARTER.</span>
              <span className="text-gradient-accent mt-1 block">
                GO FURTHER.
              </span>
            </motion.h2>

            <motion.p
              variants={revealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.2}
              className="mt-6 max-w-[34rem] text-base leading-relaxed text-slate-blue sm:text-lg sm:leading-relaxed"
            >
              Great technology is more than code. It is the ability to
              understand challenges, rethink possibilities and create solutions
              that move businesses forward.
            </motion.p>

            {/* Live Node Connection Readout */}
            <motion.div
              variants={revealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.28}
              className="mt-8 flex items-center gap-3 rounded-xl border border-white/10 bg-indigo-deep/45 px-4 py-2.5 font-mono text-[11px] tracking-[0.14em] uppercase"
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full transition-colors duration-200 ${
                  activePrinciple
                    ? activePrinciple.accent === 'cyan'
                      ? 'bg-cyan-neon shadow-[0_0_10px_#38D9FF]'
                      : 'bg-violet-electric shadow-[0_0_10px_#6655FF]'
                    : 'bg-slate-muted'
                }`}
              />
              <span className="text-slate-blue">
                {activePrinciple
                  ? `ACTIVE NODE // ${activePrinciple.number} — ${activePrinciple.title}`
                  : 'EXPLORE PRINCIPLES BELOW TO INSPECT SYSTEM NODES'}
              </span>
            </motion.div>
          </div>

          {/* Right: Interactive "THE NEXORA SYSTEM" Visual */}
          <motion.div
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={0.14}
            className="lg:col-span-7"
          >
            <NexoraSystemVisual
              activeId={activeId}
              onSelectPrinciple={setActiveId}
              reducedMotion={shouldReduceMotion}
            />
          </motion.div>
        </div>

        {/* Clean Numbered Principles Ledger with Thin Separators */}
        <div className="divide-y divide-white/10 border-y border-white/10">
          {PRINCIPLES.map((principle, index) => {
            const isHighlighted = activeId === principle.id
            const isCyan = principle.accent === 'cyan'

            return (
              <motion.div
                key={principle.id}
                initial={
                  shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.65,
                  delay: 0.06 + index * 0.09,
                  ease: EASE_NEXORA,
                }}
              >
                <button
                  type="button"
                  onMouseEnter={() => setActiveId(principle.id)}
                  onMouseLeave={() => setActiveId(null)}
                  onFocus={() => setActiveId(principle.id)}
                  onBlur={() => setActiveId(null)}
                  onClick={() =>
                    setActiveId((prev) =>
                      prev === principle.id ? null : principle.id,
                    )
                  }
                  aria-pressed={isHighlighted}
                  className={`group relative grid w-full grid-cols-1 items-center gap-4 px-4 py-7 text-left transition-colors duration-300 sm:px-6 md:grid-cols-12 md:gap-8 lg:py-8 ${
                    isHighlighted
                      ? 'bg-indigo-deep/50'
                      : 'hover:bg-indigo-deep/30'
                  }`}
                >
                  {/* Left Highlight Bar */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-y-0 left-0 w-[3px] origin-center transition-transform duration-300 ${
                      isCyan ? 'bg-cyan-neon' : 'bg-violet-electric'
                    } ${isHighlighted ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-100'}`}
                  />

                  {/* Index Number */}
                  <div className="flex items-center gap-3 md:col-span-2">
                    <span
                      className={`font-display text-3xl font-bold tracking-tight transition-colors duration-300 sm:text-4xl ${
                        isHighlighted
                          ? isCyan
                            ? 'text-cyan-neon'
                            : 'text-violet-bright'
                          : 'text-white/35 group-hover:text-white/75'
                      }`}
                    >
                      {principle.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full transition-opacity duration-300 ${
                        isCyan
                          ? 'bg-cyan-neon shadow-[0_0_8px_#38D9FF]'
                          : 'bg-violet-electric shadow-[0_0_8px_#6655FF]'
                      } ${isHighlighted ? 'opacity-100' : 'opacity-30 group-hover:opacity-80'}`}
                    />
                  </div>

                  {/* Principle Title */}
                  <div className="md:col-span-4">
                    <h3 className="font-display text-lg font-bold tracking-[0.03em] text-crisp-white uppercase sm:text-xl">
                      {principle.title}
                    </h3>
                  </div>

                  {/* Supporting Copy */}
                  <div className="md:col-span-5">
                    <p className="text-sm leading-relaxed text-slate-blue sm:text-base">
                      {principle.description}
                    </p>
                  </div>

                  {/* Node Coordinate Tag */}
                  <div className="hidden justify-end md:col-span-1 md:flex">
                    <span
                      className={`font-mono text-[10px] tracking-[0.16em] uppercase transition-colors duration-300 ${
                        isHighlighted
                          ? 'text-cyan-soft'
                          : 'text-slate-muted group-hover:text-slate-blue'
                      }`}
                    >
                      N.{principle.number}
                    </span>
                  </div>
                </button>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
