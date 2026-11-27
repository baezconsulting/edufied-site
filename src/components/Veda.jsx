import { veda } from '../site.js'

const statColors = ['text-yellow', 'text-coral', 'text-sky']
const lineColors = ['border-sky', 'border-yellow', 'border-coral']

export default function Veda() {
  return (
    <section id="veda" className="bg-navy px-6 pt-14 pb-20 text-[#e8e9ef] lg:pt-16 lg:pb-24">
      <div className="mx-auto max-w-6xl">
        <a href="/#products" className="mb-8 inline-block text-sm font-semibold text-sky hover:underline">
          ← All products
        </a>
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div className="flex items-baseline gap-4">
            <p className="text-3xl font-bold tracking-tight text-white">
              ved<span className="text-coral">∧</span>
            </p>
            <p className="text-sm font-bold tracking-[0.14em] text-sky uppercase">{veda.label}</p>
          </div>
          <p className="font-serif text-lg text-[#b9bccb]">
            {veda.tagline} <span className="text-coral">{veda.taglineAccent}</span>
          </p>
        </div>

        <h1 className="mt-8 max-w-4xl font-serif text-4xl leading-[1.06] font-medium text-white sm:text-5xl lg:text-6xl">
          {veda.title} <em className="text-sky">{veda.titleAccent}</em>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#c3c6d4]">{veda.body}</p>

        <div className="mt-14 grid gap-8 border-t border-[#424862] pt-10 md:grid-cols-3">
          {veda.stats.map((s, i) => (
            <div key={s.value}>
              <p className={`font-serif text-5xl leading-none ${statColors[i]}`}>{s.value}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-[#c3c6d4]">{s.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {veda.commitments.map((c, i) => (
            <div key={c.title} className="rounded-3xl bg-white/5 p-7">
              <h3 className={`inline-block border-b-2 pb-3 font-serif text-2xl font-medium text-white ${lineColors[i]}`}>{c.title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-[#c3c6d4]">{c.body}</p>
            </div>
          ))}
        </div>

        <p className="mt-14 max-w-4xl font-serif text-2xl leading-snug text-white">{veda.closing}</p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-[#9a9eb3]">{veda.sources}</p>
          <a href="#contact" className="rounded-full bg-white px-6 py-3 font-semibold text-navy transition-colors hover:bg-sky">
            Request a demo
          </a>
        </div>
      </div>
    </section>
  )
}
