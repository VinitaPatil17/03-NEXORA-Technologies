import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import NexoraLogo from './NexoraLogo'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
]

/**
 * Sticky glassmorphic top navigation bar with desktop links,
 * animated underlines, glowing CTA, and responsive mobile drawer.
 */
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileOpen])

  const scrollToHref = (href) => {
    const behavior = shouldReduceMotion ? 'auto' : 'smooth'

    if (href === '#home') {
      window.scrollTo({ top: 0, behavior })
      window.history.replaceState(null, '', '#home')
      return
    }

    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior, block: 'start' })
      window.history.replaceState(null, '', href)
    }
  }

  const handleDesktopHomeClick = (event) => {
    event.preventDefault()
    scrollToHref('#home')
  }

  const handleMobileNavClick = (event, href) => {
    event.preventDefault()
    setMobileOpen(false)
    // Defer scrolling slightly so the sticky header collapse does not interrupt native smooth scroll.
    window.setTimeout(() => {
      scrollToHref(href)
    }, 60)
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-midnight/80 shadow-[0_12px_40px_-18px_rgba(0,0,0,0.8)] backdrop-blur-xl'
          : 'border-b border-white/[0.06] bg-midnight/45 backdrop-blur-md'
      }`}
    >
      <nav aria-label="Primary navigation" className="w-full">
        <div className="container-nexora flex h-[4.5rem] items-center justify-between gap-6">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={handleDesktopHomeClick}
            aria-label="NEXORA Technologies — Back to top"
            className="rounded-xl py-1 pr-2 transition-opacity hover:opacity-95"
          >
            <NexoraLogo />
          </a>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-8 md:flex" role="list">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={
                    item.href === '#home' ? handleDesktopHomeClick : undefined
                  }
                  className="group relative inline-flex py-2 text-sm font-medium tracking-wide text-slate-blue transition-colors duration-200 hover:text-crisp-white focus-visible:text-crisp-white"
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0.5 h-[2px] origin-left scale-x-0 rounded-full bg-gradient-to-r from-violet-electric via-violet-bright to-cyan-neon transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Right CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <motion.a
              href="#contact"
              whileHover={shouldReduceMotion ? undefined : { y: -1, scale: 1.02 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="glow-violet group relative hidden items-center gap-2 overflow-hidden rounded-full border border-violet-bright/50 bg-violet-electric px-5 py-2.5 text-sm font-semibold text-crisp-white hover:border-cyan-neon/60 hover:bg-[#7363FF] md:inline-flex"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
              <span className="relative z-10">Let&apos;s Talk</span>
              <span
                aria-hidden="true"
                className="relative z-10 h-1.5 w-1.5 rounded-full bg-cyan-neon shadow-[0_0_8px_#38D9FF]"
              />
            </motion.a>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="glass-surface inline-flex h-10 w-10 items-center justify-center rounded-xl text-crisp-white hover:border-violet-electric/50 md:hidden"
            >
              <span className="sr-only">
                {mobileOpen ? 'Close menu' : 'Open menu'}
              </span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
                className="h-5 w-5"
              >
                {mobileOpen ? (
                  <>
                    <path d="M6 6L18 18" />
                    <path d="M18 6L6 18" />
                  </>
                ) : (
                  <>
                    <path d="M4 7H20" />
                    <path d="M4 12H20" />
                    <path d="M8 17H20" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-navigation-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden border-t border-white/10 bg-midnight/95 backdrop-blur-2xl md:hidden"
            >
              <div className="container-nexora flex flex-col gap-2 py-5">
                <ul className="flex flex-col gap-1" role="list">
                  {NAV_LINKS.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={(event) => handleMobileNavClick(event, item.href)}
                        className="group flex items-center justify-between rounded-xl px-3.5 py-3 text-base font-medium text-slate-blue transition-colors hover:bg-indigo-deep/70 hover:text-crisp-white"
                      >
                        <span>{item.label}</span>
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-cyan-neon/0 transition-colors group-hover:bg-cyan-neon"
                        />
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-2 border-t border-white/10 pt-4">
                  <a
                    href="#contact"
                    onClick={(event) => handleMobileNavClick(event, '#contact')}
                    className="glow-violet flex w-full items-center justify-center gap-2 rounded-full border border-violet-bright/50 bg-violet-electric px-5 py-3 text-sm font-semibold text-crisp-white transition-colors hover:bg-[#7363FF]"
                  >
                    <span>Let&apos;s Talk</span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-cyan-neon shadow-[0_0_8px_#38D9FF]"
                    />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
