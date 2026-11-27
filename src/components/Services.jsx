import { motion } from 'motion/react'
import { services } from '../site.js'

// Simple stroke icons, one per service, in the order of services.items.
const icons = [
  // State Reporting – Data Validation & Visualization
  <path key="0" d="M9 12l2 2 4-4M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />,
  // Custom Reporting
  <path key="1" d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  // Data Out Strategies
  <path key="2" d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />,
  // Project-based Engagements
  <path key="3" d="M9 4h6v3H9zM7 5H5v15h14V5h-2M9 12h6M9 16h4" />,
  // Data Consulting
  <path key="4" d="M4 5h16v10H9l-5 4V5zM8 9h8M8 12h5" />,
  // Sustainability Planning
  <path key="5" d="M20 4c-9 0-15 5-15 12 0 1.5.3 2.7.8 4M20 4c0 9-5 15-12 15M5.8 20C8 15 11 11 15 8" />,
  // Training
  <path key="6" d="M2 9l10-5 10 5-10 5L2 9zM6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6" />,
  // Ed-Fi Managed Services
  <path key="7" d="M4 5h16v5H4zM4 14h16v5H4zM8 7.5h.01M8 16.5h.01" />,
]

const colors = [
  'bg-indigo/12 text-indigo',
  'bg-blue/12 text-blue-dark',
  'bg-coral/15 text-coral-dark',
  'bg-yellow/25 text-[#7a5a00]',
  'bg-magenta/12 text-magenta',
  'bg-sky/30 text-blue-dark',
  'bg-indigo/12 text-indigo',
  'bg-blue/12 text-blue-dark',
]

export default function Services() {
  return (
    <section id="services" className="bg-sand px-6 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold tracking-[0.14em] text-indigo uppercase">Services</p>
          <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight sm:text-5xl">Our Services</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">{services.intro}</p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.items.map((s, i) => (
            <motion.li
              key={s}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col gap-5 rounded-3xl bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${colors[i % colors.length]}`}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6"
                  aria-hidden="true"
                >
                  {icons[i]}
                </svg>
              </span>
              <span className="text-[17px] leading-snug font-semibold">{s}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
