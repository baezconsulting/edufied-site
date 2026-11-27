import { edis, balanced } from '../site.js'
import Video from '../components/Video.jsx'

export default function EdisPage() {
  return (
    <>
      <section className="bg-[#eaf5fb] px-6 pt-14 pb-20 lg:pt-16">
        <div className="mx-auto max-w-6xl">
          <a href="/#products" className="text-sm font-semibold text-blue-dark hover:underline">
            ← All products
          </a>
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
            <img src="/edis-mark.svg" alt="" className="h-12 w-auto" />
            <span className="text-sm font-bold tracking-[0.14em] text-blue-dark uppercase">EDIS</span>
            <span className="rounded-full bg-blue px-4 py-1.5 text-sm font-semibold text-white">{edis.label}</span>
          </div>
          <div className="mt-6 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <h1 className="font-serif text-4xl leading-[1.05] font-medium tracking-tight sm:text-5xl lg:text-6xl">
                {edis.title}
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-[#4a5560]">{edis.body}</p>
              <p className="mt-6 rounded-2xl border border-[#c9e3f0] bg-white/70 px-5 py-4 leading-relaxed">
                {edis.announcement}
              </p>
              <a
                href="#contact"
                className="mt-8 inline-block rounded-full bg-indigo px-7 py-4 font-semibold text-white transition-colors hover:bg-indigo-dark"
              >
                Request a demo
              </a>
            </div>
            <div id="video" className="mx-auto w-full max-w-xl scroll-mt-28">
              <Video
                id={edis.videoId}
                title="EDIS 2-minute explainer video"
                poster={edis.videoPoster}
                caption={edis.videoCaption}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-serif text-4xl font-medium tracking-tight sm:text-5xl">{edis.howItWorks}</h2>
          <div className="mt-6 space-y-16 lg:space-y-20">
            {edis.features.map((f, i) => (
              <article key={f.title} className="grid items-center gap-10 lg:grid-cols-2">
                <div className={i % 2 ? 'lg:order-2' : ''}>
                  <p className="font-serif text-lg text-blue-dark">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-2 font-serif text-3xl font-medium sm:text-4xl">{f.title}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-muted">{f.body}</p>
                </div>
                <img src={f.image} alt={`${f.title} illustration`} loading="lazy" className="mx-auto w-full max-w-lg" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <a
            href="/balanced-classrooms/"
            className="group block rounded-3xl border-t-8 border-yellow bg-white p-8 transition-shadow hover:shadow-lg sm:p-10"
          >
            <p className="text-sm font-bold tracking-[0.14em] text-[#7a5a00] uppercase">Powered by EDIS</p>
            <h2 className="mt-3 font-serif text-3xl font-medium">{balanced.title}</h2>
            <p className="mt-3 max-w-3xl text-lg leading-relaxed text-muted">{balanced.short}</p>
            <span className="mt-4 inline-block font-semibold text-[#7a5a00] group-hover:underline">Learn more →</span>
          </a>

          <h2 className="mt-16 font-serif text-3xl font-medium sm:text-4xl">{edis.standardsTitle}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {edis.standards.map((s) => (
              <div key={s.title} className="rounded-3xl bg-white p-7">
                <h3 className="font-serif text-2xl font-medium">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-4xl font-medium tracking-tight sm:text-5xl">{edis.closingTitle}</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">{edis.closing}</p>
          <a
            href="#contact"
            className="mt-8 inline-block rounded-full bg-indigo px-8 py-4 font-semibold text-white transition-colors hover:bg-indigo-dark"
          >
            Request a demo
          </a>
        </div>
      </section>
    </>
  )
}
