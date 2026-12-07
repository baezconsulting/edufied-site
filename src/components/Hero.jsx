import { motion } from 'motion/react'
import { hero } from '../site.js'

// The Edufied logo flower.
function Flower() {
  return (
    <motion.img
      src="/edufied-mark.png"
      alt=""
      aria-hidden="true"
      width="900"
      height="900"
      className="mx-auto aspect-square w-full max-w-[400px]"
      initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
    />
  )
}

export default function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-16 pb-20 lg:grid-cols-[1.4fr_1fr] lg:pt-20 lg:pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1 className="font-serif text-5xl leading-[1.04] font-medium tracking-tight sm:text-6xl lg:text-7xl">
          {hero.title} <em className="text-indigo">{hero.titleAccent}</em>
        </h1>
        <p className="mt-7 max-w-xl border-t border-line pt-7 text-lg leading-relaxed text-muted sm:text-xl">{hero.body}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href="#contact"
            className="rounded-full bg-indigo px-7 py-4 font-semibold text-white transition-colors hover:bg-indigo-dark"
          >
            Request a demo
          </a>
          <a
            href="/edis/#video"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-7 py-4 font-semibold transition-colors hover:border-indigo"
          >
            <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5 text-indigo" aria-hidden="true">
              <path d="M6.3 2.8A1.5 1.5 0 0 0 4 4.1v11.8a1.5 1.5 0 0 0 2.3 1.3l9.4-5.9a1.5 1.5 0 0 0 0-2.6L6.3 2.8Z" />
            </svg>
            Watch the EDIS video
          </a>
        </div>
      </motion.div>
      <Flower />
    </section>
  )
}
