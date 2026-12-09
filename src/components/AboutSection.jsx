import { useId } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const EASE_NEXORA = [0.16, 1, 0.3, 1]

const MANIFESTO_PILLARS = [
  {
    number: '01',
    title: 'THINK BEYOND',
    accent: 'violet',
    tag: 'DISCOVERY & STRATEGY',
    description:
      'Challenging convention with first-principles research, bold product vision, and systems-level clarity.',
  },
  {
    number: '02',
    title: 'BUILD INTELLIGENTLY',
    accent: 'cyan',
    tag: 'ENGINEERING & CRAFT',
    description:
      'Architecting resilient software, tactile interfaces, and high-precision digital infrastructure built to endure.',
  },
  {
    number: '03',
    title: 'MOVE FORWARD',
    accent: 'dual',
    tag: 'VELOCITY & IMPACT',
    description:
      'Turning complex ambitions into measurable momentum that keeps forward-looking organizations ahead.',
  },
]

const NETWORK_NODES = [
  { id: 'n1', x: 110, y: 170, r: 6, color: 'violet', label: 'INPUT' },
  { id: 'n2', x: 230, y: 92, r: 5, color: 'cyan' },
  { id: 'n3', x: 245, y: 248, r: 5, color: 'violet' },
  { id: 'n4', x: 380, y: 155, r: 7, color: 'cyan', label: 'SYSTEMS' },
  { id: 'n5', x: 500, y: 74, r: 5, color: 'violet' },
  { id: 'n6', x: 510, y: 266, r: 5, color: 'cyan' },
  { id: 'n7', x: 625, y: 170, r: 8, color: 'dual', label: 'NEXORA CORE' },
  { id: 'n8', x: 755, y: 96, r: 5, color: 'cyan' },
  { id: 'n9', x: 770, y: 244, r: 6, color: 'violet', label: 'SYNTHESIS' },
  { id: 'n10', x: 895, y: 170, r: 6, color: 'cyan', label: 'FUTURE' },
]

const NETWORK_EDGES = [
  ['n1', 'n2'],
  ['n1', 'n3'],
  ['n1', 'n4'],
  ['n2', 'n4'],
  ['n2', 'n5'],
  ['n3', 'n4'],
  ['n3', 'n6'],
  ['n4', 'n5'],
  ['n4', 'n6'],
  ['n4', 'n7'],
  ['n5', 'n7'],
  ['n5', 'n8'],
  ['n6', 'n7'],
  ['n6', 'n9'],
  ['n7', 'n8'],
  ['n7', 'n9'],
  ['n7', 'n10'],
  ['n8', 'n10'],
  ['n9', 'n10'],
]

const NODE_MAP = Object.fromEntries(NETWORK_NODES.map((node) => [node.id, node]))

/**
 * Editorial About / Manifesto section for NEXORA Technologies.
 * Features an asymmetric layout, interconnected geometric network SVG,
 * and staggered manifesto metric blocks.
 */
export default function AboutSection() {
  const uid = useId()
  const shouldReduceMotion = useReducedMotion()

  const lineGradId = `about-net-line-${uid}`
  const glowGradId = `about-net-glow-${uid}`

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
      id="about"
      aria-labelledby="about-heading"
      className="section-nexora relative w-full overflow-x-clip"
    >
      {/* Top hairline separator and distinct deep-indigo atmospheric shift */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_50%_at_50%_15%,rgba(23,31,56,0.55),transparent_72%),radial-gradient(ellipse_45%_40%_at_85%_75%,rgba(56,217,255,0.07),transparent_65%)]"
      />

      <div className="container-nexora relative z-10 flex flex-col gap-16 lg:gap-20">
        {/* Top Meta Bar: Eyebrow + Decorative Technical Label */}
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          custom={0}
          className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="inline-flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-violet-electric shadow-[0_0_12px_#6655FF]"
            />
            <span className="font-mono text-xs font-medium tracking-[0.22em] text-crisp-white uppercase">
              BEYOND THE ORDINARY
            </span>
          </div>

          <div className="inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-slate-muted uppercase">
            <span aria-hidden="true" className="hidden h-px w-8 bg-white/15 sm:inline-block" />
            <span>SYSTEMS / IDEAS / POSSIBILITIES</span>
          </div>
        </motion.div>

        {/* 1. Asymmetric Editorial Header */}
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-14">
          <motion.div
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.08}
            className="lg:col-span-7"
          >
            <h2
              id="about-heading"
              className="font-display text-[clamp(2.25rem,5vw,4.35rem)] leading-[1.02] font-bold tracking-[-0.03em] text-crisp-white uppercase"
            >
              <span className="block">WE DON&apos;T JUST</span>
              <span className="block">BUILD TECHNOLOGY.</span>
              <span className="text-gradient-accent mt-1 block">
                WE BUILD WHAT&apos;S NEXT.
              </span>
            </h2>
          </motion.div>

          <motion.div
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.18}
            className="lg:col-span-5"
          >
            <div className="border-l border-violet-electric/50 pl-5 sm:pl-6">
              <p className="mb-3 font-mono text-[11px] tracking-[0.18em] text-cyan-soft uppercase">
                MANIFESTO // 01
              </p>
              <p className="text-base leading-relaxed text-slate-blue sm:text-lg sm:leading-relaxed">
                NEXORA is an independent technology and digital innovation company
                focused on turning complex challenges into meaningful digital
                experiences. We combine engineering, creativity and intelligent
                thinking to help businesses move forward.
              </p>
            </div>
          </motion.div>
        </div>

        {/* 2. Abstract Interconnected Network Visual */}
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          custom={0.12}
          aria-hidden="true"
          className="glass-surface glow-dual group relative overflow-hidden rounded-3xl p-4 sm:p-6 lg:p-8"
        >
          {/* Subtle Architectural Grid & Corner Luminance */}
          <div className="bg-nexora-grid pointer-events-none absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_85%_85%_at_50%_50%,black_40%,transparent_100%)]" />
          <div className="pointer-events-none absolute -top-24 left-1/3 h-56 w-56 rounded-full bg-violet-electric/15 blur-3xl transition-opacity duration-500 group-hover:opacity-90" />
          <div className="pointer-events-none absolute -right-16 -bottom-24 h-56 w-56 rounded-full bg-cyan-neon/15 blur-3xl transition-opacity duration-500 group-hover:opacity-90" />

          {/* Top Technical Frame Labels */}
          <div className="relative z-10 mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em] text-slate-muted uppercase sm:text-[11px]">
            <span className="inline-flex items-center gap-2 text-slate-blue">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-neon shadow-[0_0_8px_#38D9FF]" />
              TOPOLOGY // CONNECTED INTELLIGENCE
            </span>
            <span>NODES: 10 · LINKS: 19 · STATUS: SYNCHRONIZED</span>
          </div>

          {/* Interconnected Network SVG */}
          <div className="relative z-10 w-full">
            <svg
              viewBox="0 0 1000 340"
              fill="none"
              className="h-auto w-full"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <linearGradient id={lineGradId} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6655FF" stopOpacity="0.5" />
                  <stop offset="50%" stopColor="#38D9FF" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#6655FF" stopOpacity="0.65" />
                </linearGradient>
                <radialGradient id={glowGradId} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#38D9FF" stopOpacity="0.45" />
                  <stop offset="60%" stopColor="#6655FF" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#090D18" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Background Geometric Shapes (Polygons & Rings) */}
              <motion.polygon
                points="625,68 714,119 714,221 625,272 536,221 536,119"
                stroke="rgba(102,85,255,0.24)"
                strokeWidth="1"
                fill="rgba(23,31,56,0.25)"
                animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: '625px 170px' }}
              />
              <motion.polygon
                points="380,90 445,155 380,220 315,155"
                stroke="rgba(56,217,255,0.22)"
                strokeWidth="1"
                fill="rgba(56,217,255,0.03)"
                animate={shouldReduceMotion ? undefined : { rotate: -360 }}
                transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: '380px 155px' }}
              />
              <circle
                cx="625"
                cy="170"
                r="138"
                stroke="rgba(154,168,199,0.12)"
                strokeDasharray="3 9"
              />
              <circle cx="625" cy="170" r="88" fill={`url(#${glowGradId})`} />

              {/* Interconnected Edges with Path Reveal */}
              {NETWORK_EDGES.map(([fromId, toId], index) => {
                const from = NODE_MAP[fromId]
                const to = NODE_MAP[toId]
                const d = `M ${from.x} ${from.y} L ${to.x} ${to.y}`

                return (
                  <g key={`${fromId}-${toId}`}>
                    <line
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke="rgba(154,168,199,0.12)"
                      strokeWidth="1"
                    />
                    <motion.path
                      d={d}
                      stroke={`url(#${lineGradId})`}
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      initial={
                        shouldReduceMotion
                          ? { pathLength: 1, opacity: 0.7 }
                          : { pathLength: 0, opacity: 0 }
                      }
                      whileInView={{ pathLength: 1, opacity: 0.85 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{
                        pathLength: {
                          duration: 0.9,
                          delay: 0.08 + index * 0.035,
                          ease: EASE_NEXORA,
                        },
                        opacity: { duration: 0.4, delay: 0.08 + index * 0.035 },
                      }}
                    />
                  </g>
                )
              })}

              {/* Subtle Travelling Energy Pulses along Primary Spine */}
              {!shouldReduceMotion && (
                <>
                  <motion.circle
                    r="3"
                    fill="#38D9FF"
                    animate={{
                      cx: [110, 380, 625, 895],
                      cy: [170, 155, 170, 170],
                      opacity: [0, 1, 1, 0],
                    }}
                    transition={{
                      duration: 5.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      repeatDelay: 0.8,
                    }}
                  />
                  <motion.circle
                    r="2.8"
                    fill="#8174FF"
                    animate={{
                      cx: [230, 500, 625, 770, 895],
                      cy: [92, 74, 170, 244, 170],
                      opacity: [0, 1, 1, 1, 0],
                    }}
                    transition={{
                      duration: 6.4,
                      delay: 1.4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      repeatDelay: 1,
                    }}
                  />
                </>
              )}

              {/* Interconnected Nodes */}
              {NETWORK_NODES.map((node, idx) => {
                const strokeColor =
                  node.color === 'cyan'
                    ? '#38D9FF'
                    : node.color === 'violet'
                      ? '#6655FF'
                      : '#7BE6FF'
                const haloColor =
                  node.color === 'cyan'
                    ? 'rgba(56, 217, 255, 0.2)'
                    : 'rgba(102, 85, 255, 0.26)'

                return (
                  <g key={node.id}>
                    {/* Soft Node Halo */}
                    <motion.circle
                      cx={node.x}
                      cy={node.y}
                      r={node.r * 2.5}
                      fill={haloColor}
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : {
                              scale: [1, 1.24, 1],
                              opacity: [0.55, 0.9, 0.55],
                            }
                      }
                      transition={{
                        duration: 4.2 + (idx % 3) * 0.8,
                        delay: idx * 0.25,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                    />
                    {/* Outer Precision Ring */}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={node.r * 1.45}
                      fill="#090D18"
                      stroke={strokeColor}
                      strokeWidth="1.4"
                    />
                    {/* Luminous Inner Core */}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={node.r * 0.62}
                      fill="#F8FAFF"
                    />
                    {/* Optional Technical Node Label */}
                    {node.label && (
                      <text
                        x={node.x}
                        y={node.y + node.r * 2.8 + 12}
                        textAnchor="middle"
                        fill="#9AA8C7"
                        fontSize="10"
                        fontFamily="JetBrains Mono, ui-monospace, monospace"
                        letterSpacing="1.6"
                      >
                        {node.label}
                      </text>
                    )}
                  </g>
                )
              })}
            </svg>
          </div>
        </motion.div>

        {/* 3. Three Staggered Manifesto / Metric Blocks */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {MANIFESTO_PILLARS.map((pillar, index) => {
            const isCyan = pillar.accent === 'cyan'
            const isDual = pillar.accent === 'dual'

            const numberAccentClass = isCyan
              ? 'text-cyan-neon/90 group-hover:text-cyan-neon'
              : isDual
                ? 'text-gradient-accent'
                : 'text-violet-bright/95 group-hover:text-violet-bright'

            const topBarClass = isCyan
              ? 'from-cyan-neon/80 via-cyan-neon/30 to-transparent'
              : isDual
                ? 'from-violet-electric/80 via-cyan-neon/70 to-transparent'
                : 'from-violet-electric/85 via-violet-electric/30 to-transparent'

            const dotClass = isCyan
              ? 'bg-cyan-neon shadow-[0_0_10px_#38D9FF]'
              : isDual
                ? 'bg-gradient-to-r from-violet-electric to-cyan-neon shadow-[0_0_10px_rgba(56,217,255,0.6)]'
                : 'bg-violet-electric shadow-[0_0_10px_#6655FF]'

            return (
              <motion.article
                key={pillar.number}
                variants={revealVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                custom={0.1 + index * 0.12}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.25, ease: EASE_NEXORA }}
                className="glass-surface group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 transition-[border-color,box-shadow] duration-300 hover:border-white/25 hover:shadow-[0_20px_48px_-20px_rgba(102,85,255,0.28)] lg:p-8"
              >
                {/* Top Thin Glow Accent Line */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r opacity-75 transition-opacity duration-300 group-hover:opacity-100 ${topBarClass}`}
                />

                <div>
                  {/* Oversized Index Number & Pillar Tag */}
                  <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
                    <span
                      className={`font-display text-5xl leading-none font-bold tracking-tight transition-colors duration-300 lg:text-6xl ${numberAccentClass}`}
                    >
                      {pillar.number}
                    </span>
                    <span className="inline-flex max-w-full items-center gap-2 font-mono text-[10px] leading-snug tracking-[0.14em] text-slate-muted uppercase lg:tracking-[0.18em]">
                      <span aria-hidden="true" className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotClass}`} />
                      <span>{pillar.tag}</span>
                    </span>
                  </div>

                  {/* Thin Structural Divider */}
                  <div
                    aria-hidden="true"
                    className="my-6 h-px w-full bg-gradient-to-r from-white/15 via-white/10 to-transparent"
                  />

                  {/* Metric Block Heading */}
                  <h3 className="font-display text-lg font-bold tracking-[0.04em] text-crisp-white uppercase sm:text-xl">
                    {pillar.number} — {pillar.title}
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-blue sm:text-base">
                  {pillar.description}
                </p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
