import { calpads } from '../site.js'

export default function CalpadsPage() {
  return (
    <section className="bg-[#fdeeea] px-6 pt-14 pb-24 lg:pt-16">
      <div className="mx-auto max-w-6xl">
        <a href="/#products" className="text-sm font-semibold text-coral-dark hover:underline">
          ← All products
        </a>
        <p className="mt-8 text-sm font-bold tracking-[0.14em] text-coral-dark uppercase">{calpads.label}</p>
        <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-[1.05] font-medium tracking-tight sm:text-6xl">
          {calpads.title}
        </h1>
        <p className="mt-8 max-w-3xl text-xl leading-relaxed text-[#5d4a45]">{calpads.body}</p>
        <a
          href="#contact"
          className="mt-10 inline-block rounded-full bg-coral-dark px-8 py-4 font-semibold text-white transition-colors hover:bg-[#8a2818]"
        >
          Request a demo
        </a>
      </div>
    </section>
  )
}
