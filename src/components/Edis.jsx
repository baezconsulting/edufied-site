import { useState } from 'react'
import { edis } from '../site.js'

// Shows the YouTube thumbnail and only loads the player when clicked (faster, no tracking until play).
function Video({ id, title }) {
  const [playing, setPlaying] = useState(false)

  if (playing) {
    return (
      <iframe
        className="aspect-video w-full rounded-3xl"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    )
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group relative block aspect-video w-full overflow-hidden rounded-3xl bg-navy"
      aria-label={`Play video: ${title}`}
    >
      <img
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
      />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-xl transition-transform group-hover:scale-105">
          <svg viewBox="0 0 20 20" fill="currentColor" className="ml-1 h-8 w-8 text-blue-dark" aria-hidden="true">
            <path d="M6.3 2.8A1.5 1.5 0 0 0 4 4.1v11.8a1.5 1.5 0 0 0 2.3 1.3l9.4-5.9a1.5 1.5 0 0 0 0-2.6L6.3 2.8Z" />
          </svg>
        </span>
      </span>
    </button>
  )
}

export default function Edis() {
  return (
    <section id="products" className="scroll-mt-20">
      <div id="edis" className="scroll-mt-20 bg-[#eaf5fb] px-6 py-20 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <img src="/edis-mark.svg" alt="" className="h-11 w-auto" />
            <span className="rounded-full bg-blue px-4 py-1.5 text-sm font-semibold text-white">{edis.label}</span>
            <span className="text-sm font-bold tracking-[0.14em] text-blue-dark uppercase">EDIS</span>
          </div>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-serif text-4xl leading-[1.08] font-medium tracking-tight sm:text-5xl">{edis.title}</h2>
              <p className="mt-6 text-lg leading-relaxed text-[#4a5560]">{edis.body}</p>
              <p className="mt-6 rounded-2xl border border-[#c9e3f0] bg-white/70 px-5 py-4 text-[15px] leading-relaxed">
                {edis.announcement}
              </p>
            </div>
            <Video id={edis.videoId} title="EDIS 2-minute explainer video" />
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
            <ul className="flex flex-wrap content-start gap-2.5">
              {edis.pillars.map((p) => (
                <li key={p} className="rounded-full bg-white px-5 py-2.5 font-serif text-lg">
                  {p}
                </li>
              ))}
            </ul>
            <div className="rounded-3xl bg-white p-7">
              <p className="text-lg font-semibold">{edis.feature.title}</p>
              <p className="mt-2 leading-relaxed text-[#4a5560]">{edis.feature.body}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {edis.standards.map((s) => (
              <div key={s.title} className="rounded-3xl bg-white p-7">
                <h3 className="font-serif text-2xl font-medium">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-[#4a5560]">{s.body}</p>
              </div>
            ))}
          </div>

          <a href="#contact" className="mt-10 inline-block font-semibold text-blue-dark underline-offset-4 hover:underline">
            Request a demo →
          </a>
        </div>
      </div>
    </section>
  )
}
