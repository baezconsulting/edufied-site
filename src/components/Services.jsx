import { services } from '../site.js'

export default function Services() {
  return (
    <section id="services" className="bg-sand px-6 py-20">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <h2 className="font-serif text-4xl font-medium tracking-tight">Our Services</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">{services.intro}</p>
        </div>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {services.items.map((s) => (
            <li key={s} className="border-b border-[#ddd5c6] py-4 text-[17px] font-medium">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
