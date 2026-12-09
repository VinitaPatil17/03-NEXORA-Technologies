import { useId } from 'react'
import { motion } from 'motion/react'

const EASE_NEXORA = [0.16, 1, 0.3, 1]

/**
 * Card 01 Visual: Abstract neural network with glowing interconnected nodes.
 */
export function NeuralNetworkVisual({ isHovered, reducedMotion }) {
  const uid = useId()
  const gradId = `neural-grad-${uid}`

  const layers = [
    [
      { x: 42, y: 46, color: '#6655FF' },
      { x: 42, y: 100, color: '#38D9FF' },
      { x: 42, y: 154, color: '#6655FF' },
    ],
    [
      { x: 140, y: 34, color: '#38D9FF' },
      { x: 140, y: 78, color: '#8174FF' },
      { x: 140, y: 122, color: '#38D9FF' },
      { x: 140, y: 166, color: '#6655FF' },
    ],
    [
      { x: 238, y: 62, color: '#8174FF' },
      { x: 238, y: 138, color: '#38D9FF' },
    ],
  ]

  const connections = []
  layers[0].forEach((a, i) => {
    layers[1].forEach((b, j) => {
      connections.push({ id: `0-${i}-${j}`, from: a, to: b })
    })
  })
  layers[1].forEach((a, i) => {
    layers[2].forEach((b, j) => {
      connections.push({ id: `1-${i}-${j}`, from: a, to: b })
    })
  })

  return (
    <div
      aria-hidden="true"
      className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-midnight/60 p-3 sm:h-52"
    >
      <div className="bg-nexora-grid pointer-events-none absolute inset-0 opacity-60" />
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : { opacity: isHovered ? 0.95 : 0.55, scale: isHovered ? 1.08 : 1 }
        }
        transition={{ duration: 0.45, ease: EASE_NEXORA }}
        className="pointer-events-none absolute h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(102,85,255,0.35),rgba(56,217,255,0.14)_55%,transparent_75%)] blur-xl"
      />

      <svg viewBox="0 0 280 200" fill="none" className="relative z-10 h-full w-full max-w-[280px]">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6655FF" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#38D9FF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#8174FF" stopOpacity="0.7" />
          </linearGradient>
        </defs>

        {connections.map((conn, idx) => (
          <motion.path
            key={conn.id}
            d={`M ${conn.from.x} ${conn.from.y} C ${(conn.from.x + conn.to.x) / 2} ${conn.from.y}, ${(conn.from.x + conn.to.x) / 2} ${conn.to.y}, ${conn.to.x} ${conn.to.y}`}
            stroke={`url(#${gradId})`}
            strokeWidth={idx % 3 === 0 ? 1.4 : 0.9}
            animate={
              reducedMotion
                ? undefined
                : {
                    strokeOpacity: isHovered ? (idx % 2 === 0 ? 0.85 : 0.45) : 0.3,
                  }
            }
            transition={{ duration: 0.35, delay: (idx % 5) * 0.03 }}
          />
        ))}

        {layers.flat().map((node, idx) => (
          <g key={`${node.x}-${node.y}`}>
            <motion.circle
              cx={node.x}
              cy={node.y}
              r="11"
              fill={node.color}
              fillOpacity="0.16"
              animate={
                reducedMotion
                  ? undefined
                  : {
                      scale: isHovered ? 1.25 : [1, 1.12, 1],
                      opacity: isHovered ? 0.95 : [0.45, 0.75, 0.45],
                    }
              }
              transition={
                isHovered
                  ? { duration: 0.35, ease: EASE_NEXORA }
                  : { duration: 3.4, delay: idx * 0.2, repeat: Infinity, ease: 'easeInOut' }
              }
              style={{ transformOrigin: `${node.x}px ${node.y}px` }}
            />
            <circle
              cx={node.x}
              cy={node.y}
              r="5"
              fill="#090D18"
              stroke={node.color}
              strokeWidth="1.6"
            />
            <circle cx={node.x} cy={node.y} r="2.1" fill="#F8FAFF" />
          </g>
        ))}
      </svg>
    </div>
  )
}

/**
 * Card 02 Visual: Floating browser window with layered code-inspired UI elements.
 */
export function WebInterfaceVisual({ isHovered, reducedMotion }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-midnight/60 p-4 sm:h-52"
    >
      <div className="pointer-events-none absolute -top-10 right-6 h-32 w-32 rounded-full bg-cyan-neon/18 blur-2xl" />

      {/* Base Browser Frame */}
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                y: isHovered ? -4 : 0,
                rotateX: isHovered ? 3 : 0,
              }
        }
        transition={{ duration: 0.35, ease: EASE_NEXORA }}
        className="relative z-10 w-full max-w-[300px] rounded-xl border border-white/15 bg-indigo-deep/85 p-3 shadow-[0_18px_36px_-18px_rgba(0,0,0,0.9)] backdrop-blur-md"
      >
        {/* Browser Chrome */}
        <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-violet-electric/80" />
            <span className="h-2 w-2 rounded-full bg-cyan-neon/80" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
          </div>
          <span className="rounded-full border border-white/10 bg-midnight/70 px-2.5 py-0.5 font-mono text-[9px] tracking-[0.14em] text-slate-blue">
            APP // EDGE-UI
          </span>
        </div>

        {/* Layered UI Grid & Code Accent */}
        <div className="grid grid-cols-12 gap-2">
          <div className="col-span-7 space-y-2 rounded-lg border border-white/10 bg-midnight/60 p-2.5">
            <div className="h-2 w-16 rounded-full bg-gradient-to-r from-cyan-neon to-violet-electric" />
            <div className="h-1.5 w-full rounded-full bg-white/15" />
            <div className="h-1.5 w-4/5 rounded-full bg-white/10" />
            <div className="mt-2 flex gap-1.5 pt-1">
              <span className="h-4 w-12 rounded-md bg-violet-electric/45" />
              <span className="h-4 w-10 rounded-md border border-cyan-neon/40 bg-cyan-neon/10" />
            </div>
          </div>

          {/* Floating Code Syntax Layer */}
          <motion.div
            animate={
              reducedMotion
                ? undefined
                : {
                    x: isHovered ? 5 : 0,
                    y: isHovered ? -5 : 0,
                  }
            }
            transition={{ duration: 0.4, ease: EASE_NEXORA }}
            className="col-span-5 flex flex-col justify-between rounded-lg border border-cyan-neon/30 bg-[#0D1428]/95 p-2 shadow-[0_10px_24px_-10px_rgba(56,217,255,0.35)]"
          >
            <div className="space-y-1.5 font-mono text-[8px] leading-tight">
              <div className="flex items-center gap-1">
                <span className="h-1 w-3 rounded-full bg-violet-bright" />
                <span className="h-1 w-6 rounded-full bg-cyan-neon/80" />
              </div>
              <div className="flex items-center gap-1 pl-1.5">
                <span className="h-1 w-7 rounded-full bg-white/30" />
              </div>
              <div className="flex items-center gap-1 pl-1.5">
                <span className="h-1 w-4 rounded-full bg-cyan-neon/60" />
                <span className="h-1 w-3 rounded-full bg-violet-electric" />
              </div>
              <div className="flex items-center gap-1">
                <span className="h-1 w-5 rounded-full bg-white/20" />
              </div>
            </div>
            <span className="mt-2 font-mono text-[8px] tracking-[0.14em] text-cyan-soft uppercase">
              JSX · CSS4
            </span>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}

/**
 * Card 03 Visual: Glowing cloud structure with orbiting connection points.
 */
export function CloudOrbitVisual({ isHovered, reducedMotion }) {
  const uid = useId()
  const cloudGradId = `cloud-grad-${uid}`

  return (
    <div
      aria-hidden="true"
      className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-midnight/60 p-3 sm:h-52"
    >
      <div className="pointer-events-none absolute h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(102,85,255,0.28),rgba(56,217,255,0.12)_55%,transparent_75%)] blur-xl" />

      {/* Orbiting Connection Ring */}
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                rotate: isHovered ? 240 : 360,
                scale: isHovered ? 1.05 : 1,
              }
        }
        transition={
          isHovered
            ? { duration: 1.4, ease: EASE_NEXORA }
            : { duration: 24, repeat: Infinity, ease: 'linear' }
        }
        className="relative flex h-40 w-40 items-center justify-center rounded-full border border-dashed border-cyan-neon/35"
      >
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-neon shadow-[0_0_12px_#38D9FF]" />
        <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-violet-electric shadow-[0_0_12px_#6655FF]" />
        <span className="absolute top-1/2 -left-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-crisp-white shadow-[0_0_8px_#F8FAFF]" />
      </motion.div>

      {/* Central Glowing Cloud Core */}
      <motion.svg
        viewBox="0 0 180 120"
        fill="none"
        animate={reducedMotion ? undefined : { y: isHovered ? -4 : 0 }}
        transition={{ duration: 0.35, ease: EASE_NEXORA }}
        className="absolute z-10 h-28 w-40"
      >
        <defs>
          <linearGradient id={cloudGradId} x1="25" y1="20" x2="155" y2="100">
            <stop offset="0%" stopColor="#38D9FF" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#6655FF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#8174FF" stopOpacity="0.7" />
          </linearGradient>
        </defs>

        <path
          d="M52 88H130C144.359 88 156 76.3594 156 62C156 48.5546 145.792 37.493 132.707 36.1355C127.684 21.4847 113.788 11 97.4 11C76.7445 11 60 27.7445 60 48.4C60 49.3652 60.0366 50.3219 60.1086 51.2689C57.5608 50.4437 54.8396 50 52 50C37.6406 50 26 61.6406 26 76C26 82.6274 37.6406 88 52 88Z"
          fill="rgba(23,31,56,0.82)"
          stroke={`url(#${cloudGradId})`}
          strokeWidth="1.8"
        />
        {/* Internal Mesh Nodes */}
        <circle cx="72" cy="64" r="3" fill="#38D9FF" />
        <circle cx="96" cy="50" r="3.5" fill="#F8FAFF" />
        <circle cx="118" cy="64" r="3" fill="#8174FF" />
        <path
          d="M72 64L96 50L118 64M72 64H118"
          stroke="rgba(56,217,255,0.5)"
          strokeWidth="1.1"
        />
      </motion.svg>
    </div>
  )
}

/**
 * Card 04 Visual: Abstract geometric transformation from fragmented grid to unified prism.
 */
export function TransformationVisual({ isHovered, reducedMotion }) {
  const uid = useId()
  const prismGradId = `prism-grad-${uid}`

  return (
    <div
      aria-hidden="true"
      className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-midnight/60 p-3 sm:h-52"
    >
      <div className="bg-nexora-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute right-6 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(56,217,255,0.22),rgba(102,85,255,0.2)_55%,transparent_75%)] blur-xl" />

      <svg viewBox="0 0 300 180" fill="none" className="relative z-10 h-full w-full max-w-[300px]">
        <defs>
          <linearGradient id={prismGradId} x1="160" y1="30" x2="265" y2="150">
            <stop offset="0%" stopColor="#38D9FF" />
            <stop offset="55%" stopColor="#6655FF" />
            <stop offset="100%" stopColor="#8174FF" />
          </linearGradient>
        </defs>

        {/* Left: Legacy / Fragmented Blocks */}
        <motion.g
          animate={
            reducedMotion
              ? undefined
              : {
                  x: isHovered ? 4 : 0,
                  opacity: isHovered ? 0.75 : 0.95,
                }
          }
          transition={{ duration: 0.4, ease: EASE_NEXORA }}
        >
          <rect
            x="24"
            y="42"
            width="28"
            height="28"
            rx="4"
            stroke="rgba(154,168,199,0.35)"
            strokeWidth="1.2"
          />
          <rect
            x="40"
            y="84"
            width="24"
            height="24"
            rx="4"
            stroke="rgba(154,168,199,0.28)"
            strokeDasharray="3 3"
            strokeWidth="1.2"
          />
          <rect
            x="22"
            y="120"
            width="22"
            height="22"
            rx="4"
            stroke="rgba(102,85,255,0.45)"
            strokeWidth="1.2"
          />
        </motion.g>

        {/* Center: Transformation Vectors */}
        <motion.g
          animate={
            reducedMotion
              ? undefined
              : {
                  opacity: isHovered ? 1 : 0.6,
                }
          }
          transition={{ duration: 0.35 }}
        >
          <path
            d="M58 56C105 56 125 90 172 90"
            stroke="rgba(102,85,255,0.65)"
            strokeWidth="1.3"
            strokeDasharray="4 4"
          />
          <path
            d="M70 96C112 96 130 90 172 90"
            stroke="#38D9FF"
            strokeWidth="1.5"
          />
          <path
            d="M50 131C102 131 128 90 172 90"
            stroke="rgba(56,217,255,0.55)"
            strokeWidth="1.3"
            strokeDasharray="4 4"
          />
          <circle cx="116" cy="90" r="3" fill="#38D9FF" />
        </motion.g>

        {/* Right: Unified Futuristic Hexagonal Prism */}
        <motion.g
          animate={
            reducedMotion
              ? undefined
              : {
                  rotate: isHovered ? 30 : 0,
                  scale: isHovered ? 1.06 : 1,
                }
          }
          transition={{ duration: 0.55, ease: EASE_NEXORA }}
          style={{ transformOrigin: '220px 90px' }}
        >
          <polygon
            points="220,34 268,62 268,118 220,146 172,118 172,62"
            fill="rgba(23,31,56,0.72)"
            stroke={`url(#${prismGradId})`}
            strokeWidth="1.8"
          />
          <polygon
            points="220,52 252,90 220,128 188,90"
            fill="rgba(56,217,255,0.1)"
            stroke="#38D9FF"
            strokeOpacity="0.7"
            strokeWidth="1.1"
          />
          <path
            d="M220 34V146M172 62L268 118M268 62L172 118"
            stroke="rgba(248,250,255,0.22)"
            strokeWidth="0.9"
          />
          <circle cx="220" cy="90" r="6" fill="#F8FAFF" />
          <circle cx="220" cy="90" r="14" fill="rgba(56,217,255,0.25)" />
        </motion.g>
      </svg>
    </div>
  )
}
