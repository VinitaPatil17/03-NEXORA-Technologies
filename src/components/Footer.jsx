import { motion, useReducedMotion } from 'motion/react'
import NexoraLogo from './NexoraLogo'

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
]

const EXPLORE_ITEMS = [
  { label: 'AI & Intelligent Systems', href: '#services' },
  { label: 'Web Development', href: '#services' },
  { label: 'Cloud & Infrastructure', href: '#services' },
  { label: 'Digital Transformation', href: '#services' },
]

function FooterLink({ href, children }) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-2.5 py-1 text-sm text-slate-blue transition-colors duration-200 hover:text-crisp-white focus-visible:text-crisp-white"
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-white/20 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-3 group-hover:bg-cyan-neon group-focus-visible:w-3 group-focus-visible:bg-cyan-neon"
      />
      <span className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5">
        {children}
      </span>
    </a>
  )
}

/**
 * Multi-column NEXORA Technologies footer with animated link indicators
 * and a smooth back-to-top control.
 */
export default function Footer() {
  const shouldReduceMotion = useReducedMotion()

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <footer className="relative w-full overflow-x-clip border-t border-white/10 bg-[#070B14]/90 backdrop-blur-xl">
      {/* Subtle Top Gradient Accent Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-electric/50 to-transparent"
      />

      <div className="container-nexora py-16 lg:py-20">
        {/* Multi-Column Top Grid */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              aria-label="NEXORA Technologies — Back to top"
              className="inline-block rounded-xl py-1"
            >
              <NexoraLogo />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-blue">
              Engineering intelligent digital experiences for a world that never
              stops evolving.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs font-semibold tracking-[0.2em] text-crisp-white uppercase">
              Navigation
            </h2>
            <ul className="mt-5 flex flex-col gap-2" role="list">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <FooterLink href={item.href}>{item.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Column */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold tracking-[0.2em] text-crisp-white uppercase">
              Explore
            </h2>
            <ul className="mt-5 flex flex-col gap-2" role="list">
              {EXPLORE_ITEMS.map((item) => (
                <li key={item.label}>
                  <FooterLink href={item.href}>{item.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold tracking-[0.2em] text-crisp-white uppercase">
              Contact
            </h2>
            <div className="mt-5 space-y-4">
              <div className="rounded-2xl border border-white/10 bg-indigo-deep/40 p-4">
                <p className="font-mono text-[10px] tracking-[0.16em] text-slate-muted uppercase">
                  Placeholder Email (Demo)
                </p>
                <a
                  href="mailto:hello@example.com"
                  className="mt-1 inline-block text-sm font-medium text-cyan-soft transition-colors hover:text-crisp-white"
                >
                  hello@example.com
                </a>
              </div>

              <FooterLink href="#contact">Start a Conversation</FooterLink>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
            <p className="text-xs text-slate-blue">
              © 2026 NEXORA Technologies.
            </p>
            <span
              aria-hidden="true"
              className="hidden h-3 w-px bg-white/15 sm:inline-block"
            />
            <p className="font-mono text-[11px] tracking-[0.2em] text-slate-muted uppercase">
              ENGINEERED FOR WHAT&apos;S NEXT.
            </p>
          </div>

          <motion.button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            className="glass-surface group inline-flex items-center gap-2.5 rounded-full border border-white/15 px-4 py-2 font-mono text-[11px] tracking-[0.16em] text-crisp-white uppercase transition-colors hover:border-cyan-neon/55 hover:text-cyan-soft"
          >
            <span>Back to Top</span>
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5"
            >
              <path d="M10 15.833V4.167" />
              <path d="m5 9.167 5-5 5 5" />
            </svg>
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
