import { useId } from 'react'
import { motion } from 'motion/react'

const EASE_NEXORA = [0.16, 1, 0.3, 1]

/**
 * Project 01 Visual: Dark premium fintech dashboard concept UI.
 */
export function OrbitFinanceMockup({ isHovered, reducedMotion }) {
  const uid = useId()
  const areaGradId = `orbit-area-${uid}`
  const lineGradId = `orbit-line-${uid}`

  const bars = [
    { label: 'LIQUIDITY', width: '78%', tone: 'from-violet-electric to-cyan-neon' },
    { label: 'TREASURY', width: '62%', tone: 'from-cyan-neon to-violet-bright' },
    { label: 'RESERVES', width: '48%', tone: 'from-violet-bright to-indigo-400' },
  ]

  return (
    <motion.div
      aria-hidden="true"
      animate={
        reducedMotion
          ? undefined
          : {
              y: isHovered ? -6 : [0, -4, 0],
            }
      }
      transition={
        isHovered
          ? { duration: 0.4, ease: EASE_NEXORA }
          : { duration: 7, repeat: Infinity, ease: 'easeInOut' }
      }
      className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0A0F1E]/95 p-4 shadow-[0_28px_60px_-22px_rgba(0,0,0,0.9),0_0_40px_-16px_rgba(102,85,255,0.28)] sm:p-5"
    >
      {/* Ambient Inner Glow */}
      <div className="pointer-events-none absolute -top-16 right-8 h-44 w-44 rounded-full bg-violet-electric/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 left-8 h-36 w-36 rounded-full bg-cyan-neon/15 blur-3xl" />

      {/* Top Window Chrome */}
      <div className="relative z-10 mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-violet-electric" />
            <span className="h-2 w-2 rounded-full bg-cyan-neon" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
          </div>
          <span className="font-mono text-[10px] tracking-[0.16em] text-crisp-white uppercase">
            ORBIT // PORTFOLIO VIEW
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.14em]">
          <span className="rounded-md border border-cyan-neon/40 bg-cyan-neon/10 px-2 py-0.5 text-cyan-soft">
            CAPITAL FLOW
          </span>
          <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-slate-blue">
            MULTI-ASSET
          </span>
        </div>
      </div>

      {/* Main Dashboard Layout */}
      <div className="relative z-10 grid grid-cols-1 gap-3.5 sm:grid-cols-12">
        {/* Chart Panel */}
        <div className="rounded-xl border border-white/10 bg-indigo-deep/45 p-3.5 sm:col-span-8">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="font-mono text-[9px] tracking-[0.16em] text-slate-muted uppercase">
                NET INDEX CURVE
              </p>
              <p className="font-display mt-0.5 text-lg font-bold text-crisp-white">
                Allocation Index
              </p>
            </div>
            <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-midnight/70 px-2.5 py-1 font-mono text-[9px] text-cyan-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-neon shadow-[0_0_8px_#38D9FF]" />
              LIVE MODEL
            </div>
          </div>

          <svg viewBox="0 0 360 135" fill="none" className="h-auto w-full">
            <defs>
              <linearGradient id={lineGradId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6655FF" />
                <stop offset="55%" stopColor="#8174FF" />
                <stop offset="100%" stopColor="#38D9FF" />
              </linearGradient>
              <linearGradient id={areaGradId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#38D9FF" stopOpacity="0.28" />
                <stop offset="55%" stopColor="#6655FF" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#090D18" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Horizontal Grid Guides */}
            {[28, 60, 92, 120].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="360"
                y2={y}
                stroke="rgba(154,168,199,0.1)"
                strokeDasharray="3 5"
              />
            ))}

            {/* Area Fill */}
            <path
              d="M0 105 C42 98, 65 72, 108 78 C148 84, 175 45, 222 50 C268 55, 298 22, 360 28 L360 135 L0 135 Z"
              fill={`url(#${areaGradId})`}
            />

            {/* Animated Chart Line */}
            <motion.path
              d="M0 105 C42 98, 65 72, 108 78 C148 84, 175 45, 222 50 C268 55, 298 22, 360 28"
              stroke={`url(#${lineGradId})`}
              strokeWidth="2.4"
              strokeLinecap="round"
              initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.2, ease: EASE_NEXORA }}
            />

            {/* Highlighted Focal Nodes */}
            <circle cx="222" cy="50" r="4" fill="#090D18" stroke="#8174FF" strokeWidth="2" />
            <motion.circle
              cx="318"
              cy="28"
              r="9"
              fill="rgba(56,217,255,0.22)"
              animate={
                reducedMotion
                  ? undefined
                  : { scale: isHovered ? [1, 1.35, 1] : [1, 1.18, 1] }
              }
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '318px 28px' }}
            />
            <circle cx="318" cy="28" r="4" fill="#38D9FF" />
          </svg>
        </div>

        {/* Side Metric Panels */}
        <div className="flex flex-col justify-between gap-3 sm:col-span-4">
          <div className="rounded-xl border border-white/10 bg-indigo-deep/45 p-3">
            <p className="font-mono text-[9px] tracking-[0.16em] text-slate-muted uppercase">
              ALLOCATION MIX
            </p>
            <div className="mt-2.5 space-y-2.5">
              {bars.map((bar, idx) => (
                <div key={bar.label}>
                  <div className="mb-1 flex justify-between font-mono text-[9px] text-slate-blue">
                    <span>{bar.label}</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={reducedMotion ? { width: bar.width } : { width: '0%' }}
                      whileInView={{ width: bar.width }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.85,
                        delay: 0.2 + idx * 0.1,
                        ease: EASE_NEXORA,
                      }}
                      className={`h-full rounded-full bg-gradient-to-r ${bar.tone}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-violet-electric/30 bg-violet-electric/10 p-3">
            <p className="font-mono text-[9px] tracking-[0.16em] text-slate-blue uppercase">
              LEDGER STREAM
            </p>
            <div className="mt-2 space-y-1.5">
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-crisp-white">Settlement Pool</span>
                <span className="font-mono text-cyan-soft">CLEARED</span>
              </div>
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-slate-blue">Vault Rebalance</span>
                <span className="font-mono text-violet-bright">ACTIVE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/**
 * Project 02 Visual: Futuristic healthcare platform interface with soft cyan accents
 * and abstract medical-inspired geometry (no patient information).
 */
export function PulseHealthMockup({ isHovered, reducedMotion }) {
  const uid = useId()
  const waveGradId = `pulse-wave-${uid}`

  return (
    <motion.div
      aria-hidden="true"
      animate={
        reducedMotion
          ? undefined
          : {
              y: isHovered ? -5 : [0, -3, 0],
            }
      }
      transition={
        isHovered
          ? { duration: 0.4, ease: EASE_NEXORA }
          : { duration: 7.5, repeat: Infinity, ease: 'easeInOut' }
      }
      className="relative overflow-hidden rounded-2xl border border-cyan-neon/20 bg-[#0A1122]/95 p-4 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.85)] sm:p-5"
    >
      <div className="pointer-events-none absolute -top-12 left-10 h-36 w-36 rounded-full bg-cyan-neon/15 blur-3xl" />

      {/* Header Bar */}
      <div className="relative z-10 mb-3.5 flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-md border border-cyan-neon/40 bg-cyan-neon/10">
            <span className="h-2 w-2 rounded-full bg-cyan-neon shadow-[0_0_8px_#38D9FF]" />
          </span>
          <span className="font-mono text-[10px] tracking-[0.16em] text-crisp-white uppercase">
            PULSE // CARE OS
          </span>
        </div>
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[9px] text-cyan-soft">
          PORTAL SYNC
        </span>
      </div>

      {/* Waveform & Abstract Medical Geometry */}
      <div className="relative z-10 grid grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="rounded-xl border border-white/10 bg-indigo-deep/45 p-3 sm:col-span-7">
          <div className="mb-2 flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-slate-blue uppercase">
            <span>SIGNAL TELEMETRY</span>
            <span className="text-cyan-neon">HARMONIC</span>
          </div>

          <svg viewBox="0 0 240 82" fill="none" className="h-auto w-full">
            <defs>
              <linearGradient id={waveGradId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38D9FF" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#38D9FF" />
                <stop offset="100%" stopColor="#8174FF" />
              </linearGradient>
            </defs>
            <line x1="0" y1="42" x2="240" y2="42" stroke="rgba(56,217,255,0.12)" />
            <motion.path
              d="M0 42 H46 L58 26 L70 58 L84 14 L98 66 L112 36 L124 42 H166 L176 28 L186 52 L198 42 H240"
              stroke={`url(#${waveGradId})`}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.3, ease: EASE_NEXORA }}
            />
          </svg>
        </div>

        {/* Abstract Cellular / Geometric Rings */}
        <div className="flex flex-col justify-between gap-2 rounded-xl border border-cyan-neon/20 bg-cyan-neon/[0.05] p-3 sm:col-span-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] tracking-[0.14em] text-cyan-soft uppercase">
              MODULES
            </span>
            <motion.svg
              viewBox="0 0 36 36"
              fill="none"
              animate={reducedMotion ? undefined : { rotate: isHovered ? 90 : 0 }}
              transition={{ duration: 0.6, ease: EASE_NEXORA }}
              className="h-6 w-6"
            >
              <circle cx="18" cy="18" r="14" stroke="rgba(56,217,255,0.45)" strokeDasharray="4 4" />
              <path d="M18 11V25M11 18H25" stroke="#38D9FF" strokeWidth="1.6" strokeLinecap="round" />
            </motion.svg>
          </div>
          <div className="space-y-1.5 font-mono text-[9px] text-slate-blue">
            <div className="flex items-center justify-between rounded-md bg-midnight/60 px-2 py-1">
              <span>CARE PATHWAY</span>
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-neon" />
            </div>
            <div className="flex items-center justify-between rounded-md bg-midnight/60 px-2 py-1">
              <span>RESOURCE GUIDE</span>
              <span className="h-1.5 w-1.5 rounded-full bg-violet-bright" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/**
 * Project 03 Visual: Dark cloud infrastructure monitoring dashboard with network
 * nodes, server status indicators, and glowing system diagrams.
 */
export function VelocityCloudMockup({ isHovered, reducedMotion }) {
  const clusters = [
    { name: 'EDGE-NORTH', status: 'ONLINE', load: '64%' },
    { name: 'CORE-CENTRAL', status: 'SYNCED', load: '52%' },
    { name: 'MESH-WEST', status: 'ACTIVE', load: '71%' },
  ]

  return (
    <motion.div
      aria-hidden="true"
      animate={
        reducedMotion
          ? undefined
          : {
              y: isHovered ? -5 : [0, -3, 0],
            }
      }
      transition={
        isHovered
          ? { duration: 0.4, ease: EASE_NEXORA }
          : { duration: 8, repeat: Infinity, ease: 'easeInOut' }
      }
      className="relative overflow-hidden rounded-2xl border border-violet-electric/25 bg-[#090E1D]/95 p-4 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.85)] sm:p-5"
    >
      <div className="pointer-events-none absolute -right-10 -bottom-10 h-36 w-36 rounded-full bg-violet-electric/20 blur-3xl" />

      {/* Top Bar */}
      <div className="relative z-10 mb-3.5 flex items-center justify-between border-b border-white/10 pb-2.5">
        <span className="font-mono text-[10px] tracking-[0.16em] text-crisp-white uppercase">
          VELOCITY // MESH TOPOLOGY
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[9px] text-cyan-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-neon shadow-[0_0_8px_#38D9FF]" />
          MULTI-REGION
        </span>
      </div>

      {/* Node Topology Diagram */}
      <div className="relative z-10 mb-3 rounded-xl border border-white/10 bg-indigo-deep/40 p-2.5">
        <svg viewBox="0 0 280 86" fill="none" className="h-auto w-full">
          <motion.path
            d="M42 43 L140 20 L238 43 L140 66 Z"
            stroke="rgba(102,85,255,0.55)"
            strokeWidth="1.2"
            initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.0, ease: EASE_NEXORA }}
          />
          <line x1="42" y1="43" x2="238" y2="43" stroke="rgba(56,217,255,0.38)" strokeDasharray="3 4" />
          <line x1="140" y1="20" x2="140" y2="66" stroke="rgba(56,217,255,0.38)" />

          {[
            { x: 42, y: 43, c: '#6655FF' },
            { x: 140, y: 20, c: '#38D9FF' },
            { x: 140, y: 43, c: '#F8FAFF' },
            { x: 140, y: 66, c: '#8174FF' },
            { x: 238, y: 43, c: '#38D9FF' },
          ].map((pt, idx) => (
            <g key={`${pt.x}-${pt.y}`}>
              <motion.circle
                cx={pt.x}
                cy={pt.y}
                r="9"
                fill={pt.c}
                fillOpacity="0.18"
                animate={
                  reducedMotion
                    ? undefined
                    : { scale: isHovered ? 1.25 : [1, 1.15, 1] }
                }
                transition={{
                  duration: 3,
                  delay: idx * 0.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{ transformOrigin: `${pt.x}px ${pt.y}px` }}
              />
              <circle cx={pt.x} cy={pt.y} r="4.2" fill="#090D18" stroke={pt.c} strokeWidth="1.5" />
            </g>
          ))}
        </svg>
      </div>

      {/* Server Cluster Status Rows */}
      <div className="relative z-10 space-y-2">
        {clusters.map((cluster) => (
          <div
            key={cluster.name}
            className="flex items-center justify-between rounded-lg border border-white/10 bg-midnight/70 px-3 py-1.5 font-mono text-[9px]"
          >
            <span className="flex items-center gap-2 text-crisp-white">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-neon shadow-[0_0_6px_#38D9FF]" />
              {cluster.name}
            </span>
            <span className="text-slate-blue">{cluster.status}</span>
            <span className="text-violet-bright">{cluster.load}</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
