import { edis, calpads, veda, balanced } from '../site.js'

const cardBase = 'flex flex-col gap-4 rounded-3xl bg-white p-8 border-t-8 transition-shadow hover:shadow-lg'

function LearnMore({ href, className }) {
  return (
    <a href={href} className={`mt-auto pt-2 font-semibold underline-offset-4 hover:underline ${className}`}>
      Learn more →
    </a>
  )
}

export default function ProductCards() {
  return (
    <section id="products" className="bg-sand px-6 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-bold tracking-[0.14em] text-indigo uppercase">Products</p>
        <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.1] font-medium tracking-tight sm:text-5xl">
          Our goal is to empower our clients with the tools and expertise they need
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <article className={`${cardBase} border-blue`}>
            <div className="flex flex-wrap items-center gap-3">
              <img src="/edis-mark.svg" alt="" className="h-10 w-auto" />
              <h3 className="font-serif text-3xl font-medium">EDIS</h3>
              <span className="rounded-full bg-blue px-3 py-1 text-xs font-semibold text-white">{edis.label}</span>
            </div>
            <p className="text-lg leading-snug font-semibold">{edis.title}</p>
            <p className="leading-relaxed text-muted">{edis.body}</p>
            <p className="rounded-2xl bg-[#eaf5fb] px-4 py-3 text-sm leading-relaxed text-[#24485c]">{edis.announcementShort}</p>
            <LearnMore href="/edis/" className="text-blue-dark" />
          </article>

          <article className={`${cardBase} border-coral`}>
            <p className="text-xs font-bold tracking-[0.14em] text-coral-dark uppercase">{calpads.label}</p>
            <h3 className="font-serif text-3xl leading-tight font-medium">{calpads.title}</h3>
            <p className="leading-relaxed text-muted">{calpads.body}</p>
            <LearnMore href="/calpads/" className="text-coral-dark" />
          </article>

          <article className={`${cardBase} border-yellow`}>
            <p className="text-xs font-bold tracking-[0.14em] text-[#7a5a00] uppercase">{balanced.label}</p>
            <h3 className="font-serif text-3xl leading-tight font-medium">{balanced.title}</h3>
            <p className="leading-relaxed text-muted">{balanced.body}</p>
            <p className="rounded-2xl bg-[#fff6d9] px-4 py-3 text-sm leading-relaxed text-[#5c5030]">Powered by the EDIS integration engine, so no manual roster uploads.</p>
            <LearnMore href="/balanced-classrooms/" className="text-[#7a5a00]" />
          </article>

          <article className={`${cardBase} border-magenta`}>
            <p className="text-3xl font-bold tracking-tight">
              ved<span className="text-coral">∧</span>
            </p>
            <p className="text-xs font-bold tracking-[0.14em] text-[#8e2f71] uppercase">{veda.label}</p>
            <p className="text-lg leading-snug font-semibold">
              {veda.tagline} {veda.taglineAccent}
            </p>
            <p className="leading-relaxed text-muted">{veda.body}</p>
            <LearnMore href="/veda/" className="text-[#8e2f71]" />
          </article>
        </div>
      </div>
    </section>
  )
}
