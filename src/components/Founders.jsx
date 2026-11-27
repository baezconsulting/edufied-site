import { founders } from '../site.js'

export default function Founders() {
  return (
    <section id="team" className="px-6 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-bold tracking-[0.14em] text-indigo uppercase">Meet The Founders</p>
        <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight">Edufied’s Founding Team</h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {founders.map((f) => (
            <article key={f.name} className="rounded-3xl border border-line bg-white p-8">
              <div className="flex items-center gap-5">
                <img src={f.photo} alt={f.name} className="h-24 w-24 shrink-0 rounded-full object-cover" />
                <div>
                  <h3 className="font-serif text-2xl font-medium">{f.name}</h3>
                  <p className="mt-1 font-semibold text-indigo">{f.role}</p>
                </div>
              </div>
              <div className="mt-6 space-y-4 leading-relaxed text-muted">
                {f.bio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
