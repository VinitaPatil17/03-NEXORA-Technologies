import { useId, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

const EASE_NEXORA = [0.16, 1, 0.3, 1]

const SERVICE_OPTIONS = [
  'AI & Intelligent Systems',
  'Web Development',
  'Cloud & Infrastructure',
  'Digital Transformation',
  'Other',
]

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  company: '',
  service: 'AI & Intelligent Systems',
  details: '',
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateForm(values) {
  const errors = {}

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.'
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.service) {
    errors.service = 'Please select a service.'
  }

  if (!values.details.trim()) {
    errors.details = 'Please share a brief overview of your project.'
  } else if (values.details.trim().length < 12) {
    errors.details = 'Please include at least 12 characters about your project.'
  }

  return errors
}

/**
 * Cinematic Contact section with orbital CTA ring, glowing headline backdrop,
 * and an accessible front-end demo inquiry form.
 */
export default function ContactSection() {
  const uid = useId()
  const nameInputRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [submittedData, setSubmittedData] = useState(null)

  const orbitalGradId = `contact-orb-${uid}`

  const handleFieldChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = validateForm(values)

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    // Front-end demo submission handler — ready to connect to a backend or email API.
    setErrors({})
    setSubmittedData({ ...values })
  }

  const handleReset = () => {
    setValues(INITIAL_VALUES)
    setErrors({})
    setSubmittedData(null)
  }

  const handleFocusForm = () => {
    nameInputRef.current?.focus({ preventScroll: false })
    nameInputRef.current?.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
      block: 'center',
    })
  }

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

  const fieldBaseClass =
    'w-full rounded-xl border bg-midnight/70 px-4 py-3 text-sm text-crisp-white placeholder:text-slate-muted/75 transition-[border-color,background-color,box-shadow] duration-250 focus:border-cyan-neon/75 focus:bg-midnight/95 focus:shadow-[0_0_0_3px_rgba(56,217,255,0.16)] focus:outline-none sm:text-base'

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-nexora relative w-full overflow-x-clip"
    >
      {/* Top Hairline Separator */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      {/* Dramatic Radial Glow Behind Headline & Section */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                scale: [1, 1.06, 1],
                opacity: [0.75, 0.95, 0.75],
              }
        }
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-10 left-[-10%] h-[420px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(102,85,255,0.28)_0%,rgba(56,217,255,0.14)_42%,transparent_72%)] blur-3xl"
      />

      <div className="container-nexora relative z-10 grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Cinematic Headline & Orbital CTA */}
        <div className="relative flex flex-col items-start lg:col-span-5">
          {/* Eyebrow */}
          <motion.div
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            custom={0}
            className="glass-pill mb-6 inline-flex items-center gap-2.5 px-4 py-1.5"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-cyan-neon shadow-[0_0_10px_#38D9FF]"
            />
            <span className="font-mono text-xs font-medium tracking-[0.22em] text-crisp-white uppercase">
              HAVE SOMETHING IN MIND?
            </span>
          </motion.div>

          {/* Main Gradient Headline */}
          <motion.h2
            id="contact-heading"
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            custom={0.1}
            className="font-display relative text-[clamp(2.65rem,5.4vw,4.75rem)] leading-[0.98] font-bold tracking-[-0.03em] uppercase"
          >
            <span className="text-gradient-subtle block">LET&apos;S BUILD</span>
            <span className="text-gradient-sweep mt-1 block drop-shadow-[0_0_26px_rgba(102,85,255,0.42)]">
              WHAT&apos;S NEXT.
            </span>
          </motion.h2>

          {/* Supporting Paragraph */}
          <motion.p
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            custom={0.2}
            className="mt-6 max-w-[32rem] text-base leading-relaxed text-slate-blue sm:text-lg sm:leading-relaxed"
          >
            Have an idea, a challenge or a project in mind? Let&apos;s explore
            what technology can make possible.
          </motion.p>

          {/* Primary CTA Surrounded by Abstract Orbital SVG Elements */}
          <motion.div
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            custom={0.28}
            className="relative mt-10 flex flex-col items-start gap-4"
          >
            <div className="relative inline-flex items-center justify-center p-4 sm:p-5">
              {/* Abstract Concentric Orbital SVG Framing the CTA */}
              <motion.svg
                viewBox="0 0 300 120"
                fill="none"
                aria-hidden="true"
                animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)] opacity-75"
              >
                <defs>
                  <linearGradient id={orbitalGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6655FF" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="#38D9FF" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#6655FF" stopOpacity="0.15" />
                  </linearGradient>
                </defs>
                <ellipse
                  cx="150"
                  cy="60"
                  rx="142"
                  ry="48"
                  stroke={`url(#${orbitalGradId})`}
                  strokeWidth="1"
                  strokeDasharray="60 18 12 18"
                />
                <circle cx="290" cy="60" r="3.5" fill="#38D9FF" />
                <circle cx="12" cy="60" r="3" fill="#6655FF" />
              </motion.svg>

              <motion.svg
                viewBox="0 0 300 120"
                fill="none"
                aria-hidden="true"
                animate={shouldReduceMotion ? undefined : { rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute -inset-2 h-[calc(100%+1rem)] w-[calc(100%+1rem)] opacity-55"
              >
                <ellipse
                  cx="150"
                  cy="60"
                  rx="132"
                  ry="40"
                  stroke="rgba(154,168,199,0.28)"
                  strokeWidth="1"
                  strokeDasharray="3 8"
                />
              </motion.svg>

              <motion.button
                type="button"
                onClick={handleFocusForm}
                whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.22, ease: EASE_NEXORA }}
                className="glow-violet group relative z-10 inline-flex items-center gap-3 overflow-hidden rounded-full border border-violet-bright/60 bg-violet-electric px-7 py-4 text-sm font-semibold tracking-wide text-crisp-white hover:border-cyan-neon/70 hover:bg-[#7363FF] sm:text-base"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                <span className="relative z-10">Start a Conversation</span>
                <svg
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
                </svg>
              </motion.button>
            </div>

            <p className="pl-2 font-mono text-[11px] tracking-[0.22em] text-cyan-soft uppercase">
              WE&apos;D LOVE TO HEAR FROM YOU.
            </p>
          </motion.div>
        </div>

        {/* Right Column: Large Glassmorphic Contact Form Panel */}
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          custom={0.14}
          className="lg:col-span-7"
        >
          <div className="glass-elevated glow-dual relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-violet-electric via-cyan-neon to-transparent"
            />

            {/* Panel Header */}
            <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
              <div>
                <p className="font-mono text-[11px] tracking-[0.2em] text-cyan-soft uppercase">
                  PROJECT INQUIRY // BRIEF
                </p>
                <h3 className="font-display mt-1 text-xl font-bold text-crisp-white sm:text-2xl">
                  Tell us about your vision
                </h3>
              </div>

              <span className="glass-pill inline-flex items-center gap-2 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-slate-blue uppercase">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-violet-bright"
                />
                DEMO FORM
              </span>
            </div>

            <AnimatePresence mode="wait">
              {submittedData ? (
                <motion.div
                  key="demo-success"
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }
                  }
                  transition={{ duration: 0.35, ease: EASE_NEXORA }}
                  role="status"
                  aria-live="polite"
                  className="rounded-2xl border border-cyan-neon/35 bg-midnight/75 p-6 sm:p-8"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-neon/40 bg-cyan-neon/10 text-cyan-neon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-5 w-5"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </div>

                  <p className="font-mono text-[11px] tracking-[0.18em] text-cyan-soft uppercase">
                    VALIDATION COMPLETE // FRONT-END DEMO
                  </p>
                  <h4 className="font-display mt-2 text-2xl font-bold text-crisp-white">
                    Thank you, {submittedData.fullName}.
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-slate-blue sm:text-base">
                    Your input passed client-side validation for{' '}
                    <span className="font-medium text-crisp-white">
                      {submittedData.service}
                    </span>
                    . Please note that this is a front-end demonstration form —
                    no email has been sent and no submission has been stored.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-full border border-white/15 bg-indigo-deep/75 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-crisp-white uppercase transition-colors hover:border-cyan-neon/55 hover:text-cyan-soft"
                    >
                      Reset Demo Form
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  noValidate
                  onSubmit={handleSubmit}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor={`${uid}-fullName`}
                        className="mb-2 block text-xs font-medium tracking-[0.12em] text-slate-blue uppercase"
                      >
                        Full Name <span className="text-cyan-neon">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id={`${uid}-fullName`}
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.fullName}
                        onChange={handleFieldChange}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={
                          errors.fullName ? `${uid}-fullName-err` : undefined
                        }
                        placeholder="Alex Rivera"
                        className={`${fieldBaseClass} ${
                          errors.fullName
                            ? 'border-[#FF7B93]/80'
                            : 'border-white/15 hover:border-white/25'
                        }`}
                      />
                      {errors.fullName && (
                        <p
                          id={`${uid}-fullName-err`}
                          role="alert"
                          className="mt-1.5 text-xs text-[#FF8FA3]"
                        >
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor={`${uid}-email`}
                        className="mb-2 block text-xs font-medium tracking-[0.12em] text-slate-blue uppercase"
                      >
                        Email Address <span className="text-cyan-neon">*</span>
                      </label>
                      <input
                        id={`${uid}-email`}
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={values.email}
                        onChange={handleFieldChange}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? `${uid}-email-err` : undefined
                        }
                        placeholder="you@example.com"
                        className={`${fieldBaseClass} ${
                          errors.email
                            ? 'border-[#FF7B93]/80'
                            : 'border-white/15 hover:border-white/25'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id={`${uid}-email-err`}
                          role="alert"
                          className="mt-1.5 text-xs text-[#FF8FA3]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Company / Organization (optional) */}
                    <div>
                      <label
                        htmlFor={`${uid}-company`}
                        className="mb-2 block text-xs font-medium tracking-[0.12em] text-slate-blue uppercase"
                      >
                        Company / Organization{' '}
                        <span className="text-slate-muted">(Optional)</span>
                      </label>
                      <input
                        id={`${uid}-company`}
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={values.company}
                        onChange={handleFieldChange}
                        placeholder="Your company or team"
                        className={`${fieldBaseClass} border-white/15 hover:border-white/25`}
                      />
                    </div>

                    {/* Service Interested In */}
                    <div>
                      <label
                        htmlFor={`${uid}-service`}
                        className="mb-2 block text-xs font-medium tracking-[0.12em] text-slate-blue uppercase"
                      >
                        Service Interested In{' '}
                        <span className="text-cyan-neon">*</span>
                      </label>
                      <select
                        id={`${uid}-service`}
                        name="service"
                        required
                        value={values.service}
                        onChange={handleFieldChange}
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={
                          errors.service ? `${uid}-service-err` : undefined
                        }
                        className={`${fieldBaseClass} cursor-pointer ${
                          errors.service
                            ? 'border-[#FF7B93]/80'
                            : 'border-white/15 hover:border-white/25'
                        }`}
                      >
                        {SERVICE_OPTIONS.map((option) => (
                          <option
                            key={option}
                            value={option}
                            className="bg-[#090D18] text-crisp-white"
                          >
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p
                          id={`${uid}-service-err`}
                          role="alert"
                          className="mt-1.5 text-xs text-[#FF8FA3]"
                        >
                          {errors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Project Details */}
                  <div>
                    <label
                      htmlFor={`${uid}-details`}
                      className="mb-2 block text-xs font-medium tracking-[0.12em] text-slate-blue uppercase"
                    >
                      Project Details <span className="text-cyan-neon">*</span>
                    </label>
                    <textarea
                      id={`${uid}-details`}
                      name="details"
                      rows={4}
                      required
                      value={values.details}
                      onChange={handleFieldChange}
                      aria-invalid={Boolean(errors.details)}
                      aria-describedby={
                        errors.details ? `${uid}-details-err` : undefined
                      }
                      placeholder="Share your goals, timeline, or technical challenge..."
                      className={`${fieldBaseClass} resize-y ${
                        errors.details
                          ? 'border-[#FF7B93]/80'
                          : 'border-white/15 hover:border-white/25'
                      }`}
                    />
                    {errors.details && (
                      <p
                        id={`${uid}-details-err`}
                        role="alert"
                        className="mt-1.5 text-xs text-[#FF8FA3]"
                      >
                        {errors.details}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                    <p className="font-mono text-[10px] tracking-[0.14em] text-slate-muted uppercase">
                      CLIENT-SIDE VALIDATION DEMO · NO DATA TRANSMITTED
                    </p>

                    <motion.button
                      type="submit"
                      whileHover={
                        shouldReduceMotion ? undefined : { y: -2, scale: 1.015 }
                      }
                      whileTap={
                        shouldReduceMotion ? undefined : { scale: 0.985 }
                      }
                      transition={{ duration: 0.2, ease: EASE_NEXORA }}
                      className="glow-violet group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full border border-violet-bright/60 bg-violet-electric px-7 py-3.5 text-sm font-semibold tracking-wide text-crisp-white hover:border-cyan-neon/70 hover:bg-[#7363FF] sm:w-auto"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                      />
                      <span className="relative z-10">Send Message</span>
                      <svg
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
                      </svg>
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
