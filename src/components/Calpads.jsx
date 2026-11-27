import { calpads } from '../site.js'

export default function Calpads() {
  return (
    <section id="calpads" className="bg-[#fdeeea] px-6 py-20">
      <div className="mx-auto grid max-w-6xl items-end gap-10 lg:grid-cols-2">
        <div>
          <p className="text-sm font-bold tracking-[0.14em] text-coral-dark uppercase">{calpads.label}</p>
          <h2 className="mt-5 font-serif text-4xl leading-[1.08] font-medium tracking-tight sm:text-5xl">{calpads.title}</h2>
        </div>
        <div>
          <p className="text-lg leading-relaxed text-[#5d4a45]">{calpads.body}</p>
          <a href="#contact" className="mt-5 inline-block font-semibold text-coral-dark underline-offset-4 hover:underline">
            Request a demo →
          </a>
        </div>
      </div>
    </section>
  )
}
